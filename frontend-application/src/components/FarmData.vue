<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { 
    IonList, 
    IonListHeader, 
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption
} from '@ionic/vue'; 
import { SensorData } from '@/services/sensor';
import SeverityIcon from './SeverityIcon.vue';
import ChartSelector from './ChartSelector.vue';
import MeasureChart from './MeasureChart.vue';
import { MeasureData, MeasureType, getAllMeasuresPerSensor } from '@/services/measure';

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
        MeasureChart
    },
    props: {
        farmName: {
            type: String,
            required: true
        },
        sensorData: {
            type: Array as PropType<SensorData[]>,
            required: true,
        }
    },
    data() {
        return {
            selectedSensor: '' as string,
            allMeasures: {
                "Umidità": [],
                "Temperatura": [],
                "Azoto": [],
                "Potassio": [],
                "Fosforo": [],
                "Salinità": [],
                "Conducibilità": []
            } as Record<MeasureType, MeasureData[]>,
            selectedMeasureType: 'Temperatura' as MeasureType
        }
    },
    mounted() {
        if (this.sensorData.length > 0) {
            this.selectedSensor = this.sensorData[0].serialNumber;
        }
    },
    watch: {
        async selectedSensor(newSensor) {
            if (!newSensor) return;
            this.allMeasures = await getAllMeasuresPerSensor(newSensor);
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
        }
    }
})
</script>

<template>
<h1>{{ farmName }}</h1>
<IonList>
    <IonListHeader>
        <IonLabel>
            <h1>Sensori collegati alla fattoria</h1>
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
    <div v-if="selectedSensor">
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
</div>

</template>

<style scoped>
.chart-section {
  position: relative;
  padding-bottom: 6rem;
}

.chart-data-wrapper {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  background: #fff;
  border-radius: 1rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  padding: 1rem;
}
</style>
