<script lang="ts">
import { defineComponent } from 'vue';
import { IonContent, IonPage, IonSpinner } from '@ionic/vue';
import Map from '../components/Map.vue';
import Navbar from '../components/Navbar.vue';
import { PinPointInfo } from '@/components/PinPoint.vue';
import { getAllSensorsByUser } from '@/services/sensor';

export default defineComponent({
  name: 'HomePage',
  components: {
    IonContent, 
    IonPage,
    IonSpinner,
    Map,
    Navbar
  },
  data() {
    return {
      points: [] as PinPointInfo[],
      pinsLoaded: false,
      mapLoaded: false
    }
  },
  async mounted() {
    this.points = await getAllSensorsByUser();
    this.pinsLoaded = true;
  },
  methods: {
    receiveMapLoaded() {
      this.mapLoaded = true;
    }
  }
})
</script>

<template>
  <ion-page>
    <Navbar page-on="home-page"></Navbar>
    <ion-content :fullscreen="true">
      <div v-if="pinsLoaded" id="container">
        <Map :pin-points="points" @map-loaded="receiveMapLoaded"></Map>
        <div v-if="!mapLoaded" class="spinner-overlay">
          <h1>Caricando la mappa</h1>
          <IonSpinner name="dots" />
        </div>
      </div>
      <div v-else-if="!pinsLoaded" class="spinner-overlay">
          <h1>Ottenendo i dati dal server</h1>
          <IonSpinner name="dots" />
        </div>
    </ion-content>
  </ion-page>
</template>

<style scoped>
#container {
  height: 100%;
  width: 100%;
}

.spinner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.8); /* semi-transparent white */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 10; /* ensures it stays above the map */
  backdrop-filter: blur(2px); /* optional: adds a soft blur effect */
}

.spinner-overlay h1 {
  margin-bottom: 1rem;
  color: #333;
  font-size: 1.2rem;
  text-align: center;
}

</style>
