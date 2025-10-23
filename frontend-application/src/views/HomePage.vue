<template>
  <ion-page>
    <Navbar></Navbar>
    <ion-content :fullscreen="true">
      <Map :pin-points="points"></Map>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonPage, toastController } from '@ionic/vue';
import Map from '../components/Map.vue';
import Navbar from '../components/Navbar.vue';
import { PinPointInfo } from '@/components/PinPoint.vue';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

const points: PinPointInfo[] = [
  new PinPointInfo('1', 'success', 'Sensor Roma', new Date(), 41.9028, 12.4964),
  new PinPointInfo('2', 'warning', 'Sensor Napoli', new Date(), 40.8518, 14.2681),
]

</script>

<style scoped>
#container {
  text-align: center;
  
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
}

#container strong {
  font-size: 20px;
  line-height: 26px;
}

#container p {
  font-size: 16px;
  line-height: 22px;
  
  color: #8c8c8c;
  
  margin: 0;
}

#container a {
  text-decoration: none;
}
</style>
