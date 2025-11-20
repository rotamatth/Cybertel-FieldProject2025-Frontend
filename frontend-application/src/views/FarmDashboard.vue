<script lang="ts">
import FarmData from '@/components/FarmData.vue';
import { getAllSensorsByFarmUuid, SensorData } from '@/services/sensor';
import { IonPage, IonContent } from '@ionic/vue';
import Navbar from '@/components/Navbar.vue';
import { defineComponent } from 'vue';
import { useRoute } from 'vue-router';

export default defineComponent({
    name: 'FarmDashboard',
    components: {
        FarmData,
        Navbar,
        IonPage,
        IonContent
    },
    props: {
        farm_uuid: {
            type: String,
            required: true
        }
    },
    data() {
        return {
            farmName: '' as string,
            latitude: 0 as number,
            longitude: 0 as number,
            sensorData: [] as SensorData[],
            selected_sensor_uuid: '' as string
        };
    },
    created() {
        const route = useRoute();
        this.farmName = route.query.farmName as string;
        this.latitude = parseFloat(route.query.latitude as string);
        this.longitude = parseFloat(route.query.longitude as string);
        this.selected_sensor_uuid = route.query.selected_sensor_uuid as string;
    },
    async mounted() {
        this.sensorData = await getAllSensorsByFarmUuid(this.farm_uuid)
    }
})
</script>

<template>
    <IonPage>
        <Navbar page-on="farm-list"></Navbar>
        <IonContent class="ion-padding">
            <FarmData
                :farm-name="farmName"
                :latitude="latitude"
                :longitude="longitude"
                :sensor-data="sensorData"
                :selected_sensor_uuid="selected_sensor_uuid"
            ></FarmData>
        </IonContent>
    </IonPage>
</template>