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
<div v-if="selectedSensor" class="chart-section">
  <div class="chart-wrapper">
    <MeasureChart 
      v-if="allMeasures[selectedMeasureType].length"
      :measureData="allMeasures[selectedMeasureType]"
      :measurementType="selectedMeasureType"
    />
    <p v-else>
      Nessun dato disponibile per {{ selectedMeasureType.toLowerCase() }}.
    </p>
  </div>
  <ChartSelector @selectType="handleMeasureTypeSelect"/>
</div>
</template>

<style scoped>
.chart-section {
  position: relative;
  padding-bottom: 6rem;
}

.chart-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 1.5rem;
  text-align: center;
}

.chart-wrapper p {
  text-align: center;
  font-size: 1.1rem;
  color: #666;
}
</style>
