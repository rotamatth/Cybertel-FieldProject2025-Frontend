<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { 
    IonList, 
    IonListHeader, 
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonSpinner,
    IonContent,
    IonIcon
} from '@ionic/vue'; 
import {
    sunnyOutline,
    cloudyOutline,
    rainyOutline,
    snowOutline,
    waterOutline
} from 'ionicons/icons'; 
import { SensorData } from '@/services/sensor';
import SeverityIcon from './SeverityIcon.vue';
import ChartSelector from './ChartSelector.vue';
import MeasureChart from './MeasureChart.vue';
import { MeasureData, MeasureType, getAllMeasuresPerSensor } from '@/services/measure';
import { getSimpleMeteo } from '@/services/weather';

export default defineComponent({
    name: 'FarmData',
    components: {
        IonList, 
        IonListHeader, 
        IonItem, 
        IonLabel,
        IonSelect,
        IonSelectOption,
        SeverityIcon,
        ChartSelector,
        MeasureChart,
        IonSpinner,
        IonContent,
        IonIcon
    },
    props: {
        farmName: {
            type: String,
            required: true
        },
        latitude: {
            type: Number,
            required: true
        },
        longitude: {
            type: Number,
            required: true
        },
        sensorData: {
            type: Array as PropType<SensorData[]>,
            required: true,
        },
        selected_sensor_uuid: {
            type: String,
            required: false
        }
    },
    computed: {
        weatherIcon(): string {
            if (!this.meteoInfo) return cloudyOutline;
            const { rain, snowfall, cloud_cover } = this.meteoInfo.current;
            if (snowfall > 0) return snowOutline;
            if (rain > 0) return rainyOutline;
            if (cloud_cover > 60) return cloudyOutline;
            return sunnyOutline;
        }
    },
    data() {
        return {
            selectedSensor: this.selected_sensor_uuid || '' as string,
            allMeasures: {
                "Umidità": [],
                "Temperatura": [],
                "Azoto": [],
                "Potassio": [],
                "Fosforo": [],
                "Salinità": [],
                "Conducibilità": [],
                "Ph": []
            } as Record<MeasureType, MeasureData[]>,
            selectedMeasureType: 'Temperatura' as MeasureType,
            measurementsLoaded: false,
            sunnyOutline: sunnyOutline,
            cloudyOutline: cloudyOutline,
            rainyOutline: rainyOutline,
            snowOutline: snowOutline,
            waterOutline: waterOutline,
            meteoInfo: null as any
        }
    },
    async mounted() {
        if (this.sensorData.length > 0) {
            this.selectedSensor = this.sensorData[0].serialNumber;
        }
        this.meteoInfo = await getSimpleMeteo({
            latitude: this.latitude, 
            longitude: this.longitude
        });
        if(this.selected_sensor_uuid){
            await this.loadMeasurements(this.selected_sensor_uuid);
        }
    },
    watch: {
        async selectedSensor(newSensor) {
            await this.loadMeasurements(newSensor);
        },
        sensorData: {
            handler(newSensors) {
                if (newSensors.length > 0 && !this.selectedSensor) {
                    this.selectedSensor = newSensors[0].sensor_serial_number;
                }
            },
            immediate: true
        }
    },
    methods: {
        handleMeasureTypeSelect(type: MeasureType) {
            this.selectedMeasureType = type;
        },
        async loadMeasurements(newSensor: string) {
            if (!newSensor) return;
            this.measurementsLoaded = false;
            this.allMeasures = await getAllMeasuresPerSensor(newSensor);
            this.measurementsLoaded = true;
        }
    }
})
</script>

<template>
    <div class="title">
        <span id="farm-name">{{ farmName }}</span>
        <div class="weather-text">
            <IonIcon :icon="weatherIcon"/>
            {{ meteoInfo.current.temperature_2m.toFixed(1) }} °C
        </div>
    </div>
    <IonList>
        <IonListHeader>
            <IonLabel>
                <h2>Sensori collegati alla fattoria</h2>
            </IonLabel>
        </IonListHeader>
        <IonItem 
            v-for="sensor in sensorData"
            :key="sensor.serialNumber"
            button
            @click="selectedSensor = sensor.serialNumber" 
            :color="selectedSensor === sensor.serialNumber ? 'light' : ''"
            >
            <SeverityIcon :severity="sensor.severity" slot="start"/>
            <IonLabel>
                <span><strong>{{ sensor.name }}</strong>, numero seriale: {{ sensor.serialNumber }} </span>
            </IonLabel>
        </IonItem>
    </IonList>
    <div class="chart-data-wrapper">
        <IonSelect 
            :disabled="sensorData.length === 0" 
            aria-label="Farm" 
            interface="popover" 
            placeholder="Seleziona un sensore" 
            v-model="selectedSensor" 
            >
            <div slot="label">Grafici per il sensore: </div>
            <br/>
            <IonSelectOption v-for="sensor in sensorData" :key="sensor.serialNumber" :value="sensor.serialNumber">
                {{ sensor.name }}
            </IonSelectOption>
        </IonSelect>
        <div v-if="selectedSensor && measurementsLoaded">
            <MeasureChart 
                v-if="allMeasures[selectedMeasureType].length"
                :measureData="allMeasures[selectedMeasureType]"
                :measurementType="selectedMeasureType"
            />
            <p v-else>
                Nessun dato disponibile per {{ selectedMeasureType.toLowerCase() }}.
            </p>
            <ChartSelector @selectType="handleMeasureTypeSelect"/>
        </div>
        <div v-else-if="selectedSensor && !measurementsLoaded" class="spinner-div">
            <IonSpinner name="dots"></IonSpinner>
        </div>
    </div>

</template>

<style scoped>
.chart-data-wrapper {
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
    background: #fff;
    border-radius: 1rem;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    padding: 1rem;
}

.spinner-div{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.weather-text {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 1.5em;
    font-weight: 300;
}

.title {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
}

#farm-name {
    font-size: 1.5em;
    font-weight: 500;
}
</style>
