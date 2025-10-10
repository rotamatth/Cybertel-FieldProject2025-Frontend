<script lang="ts">
import { defineComponent, onMounted, PropType, nextTick } from "vue";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { useGeographic } from "ol/proj";
import Overlay from "ol/Overlay";
import { createApp } from "vue";
import PinPoint, { PinPointInfo } from "./PinPoint.vue";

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
      mainMap: null as unknown as Map,
      initialCoordinates: [12.4964, 41.9028], // Example: Rome
    };
  },
  async mounted() {
    this.initMap();
  },
  methods: {
    async initMap() {
      useGeographic();

      this.mainMap = new Map({
        layers: [
          new TileLayer({
            source: new OSM(),
          }),
        ],
        target: "map",
        view: new View({
          center: this.initialCoordinates,
          zoom: 10,
        }),
      });

      await nextTick();

      // Add a DOM overlay for each PinPoint
      this.pinPoints.forEach((pinPointInfo) => {
        const el = document.createElement("div");
        el.className = "pinpoint-wrapper";

        // Mount a fresh Vue instance of PinPoint
        const markerApp = createApp(PinPoint, { pinPointInfo });
        markerApp.mount(el);

        const overlay = new Overlay({
          element: el,
          position: [pinPointInfo.longitude, pinPointInfo.latitude],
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
