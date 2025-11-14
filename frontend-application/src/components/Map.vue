<script lang="ts">
import { defineComponent, PropType, nextTick } from "vue";
import { h, render } from "vue";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { useGeographic } from "ol/proj";
import Overlay from "ol/Overlay";
import { createApp } from "vue";
import PinPoint, { PinPointInfo } from "./PinPoint.vue";
import { getCoordinates, Coordinates } from "@/services/coordinate";

export default defineComponent({
  name: "Map",
  components: { PinPoint },
  props: {
    pinPoints: {
      type: Array as PropType<PinPointInfo[]>,
      required: true
    }
  },
  data() {
    return {
      mainMap: null as unknown as Map
    };
  },
  async mounted() {
    await this.initMap();
    this.$emit('map-loaded');
  },
  methods: {
    async obtainGpsLocation() {
      let coords: Coordinates = await getCoordinates()
      console.log("COORDINATES: ", coords.longitude, coords.latitude)
      return [coords.longitude, coords.latitude]
    },
    async initMap() {
      await nextTick();
      useGeographic();

      const center = await this.obtainGpsLocation();

      this.mainMap = new Map({
        layers: [
          new TileLayer({
            source: new OSM(),
          }),
        ],
        target: "map",
        view: new View({
          center,
          zoom: 10,
        }),
      });

      await nextTick();

      // Add a DOM overlay for each PinPoint
      this.pinPoints.forEach((pinPointInfo) => {
        const el = document.createElement("div");
        el.className = "pinpoint-wrapper";

        // Create a VNode that belongs to the SAME app → router is available
        const vnode = h(PinPoint, { pinPointInfo, router: this.$router });
        render(vnode, el);

        const overlay = new Overlay({
          element: el,
          position: [
            pinPointInfo.longitude ?? 0,
            pinPointInfo.latitude ?? 0
          ],
          positioning: "bottom-center",
          stopEvent: false,
        });

        this.mainMap.addOverlay(overlay);
      });

      // Force resize for Ionic content
      setTimeout(() => {
        this.mainMap.updateSize();
      }, 500);
    },
  },
});
</script>

<template>
  <div id="map" class="map"></div>
</template>

<style scoped>
.map {
  height: 100%;
  width: 100%;
  position: relative;
}

.pinpoint-wrapper {
  transform: translate(-50%, -100%);
}
</style>
