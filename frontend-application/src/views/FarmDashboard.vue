<script lang="ts">
import FarmData from '@/components/FarmData.vue';
import { getAllSensorsByFarmUuid, SensorData } from '@/services/sensor';
import { defineComponent } from 'vue';
import { useRoute } from 'vue-router';

export default defineComponent({
    name: 'FarmDashboard',
    components: {
        FarmData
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
        };
    },
    created() {
        const route = useRoute();
        this.farmName = route.query.farmName as string;
        this.latitude = parseFloat(route.query.latitude as string);
        this.longitude = parseFloat(route.query.longitude as string);
    },
    async mounted() {
        this.sensorData = await getAllSensorsByFarmUuid(this.farm_uuid)
    }
})
</script>

<template>
<FarmData
    :farm-name="farmName"
    :latitude="latitude"
    :longitude="longitude",
    :sensor-data="sensorData"
></FarmData>
</template>

<style>
</style>