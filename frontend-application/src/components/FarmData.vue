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
            this.selectedSensor = this.sensorData[0].sensor_serial_number;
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
<IonList>
    <IonListHeader>
        <IonLabel>
            <h1>{{ farmName }}</h1>
        </IonLabel>
    </IonListHeader>
    <IonItem v-for="sensor in sensorData">
        <IonLabel>
            <h2>{{ sensor.name }}</h2>
            <span> {{ sensor.sensor_serial_number }} </span>
            <SeverityIcon :severity="sensor.severity" slot="end"/>
        </IonLabel>
    </IonItem>
</IonList>
<IonSelect 
  :disabled="sensorData.length === 0" 
  aria-label="Farm" 
  interface="popover" 
  placeholder="Seleziona una fattoria" 
  v-model="selectedSensor" 
  >
  <div slot="label">Visualizza grafici del sensore: </div>
  <br/>
  <IonSelectOption v-for="sensor in sensorData" :key="sensor.sensor_serial_number" :value="sensor.sensor_serial_number">
    {{ sensor.name }}
  </IonSelectOption>
</IonSelect>
<div v-if="selectedSensor">
    <ChartSelector @selectType="handleMeasureTypeSelect"/>
    <MeasureChart 
        v-if="allMeasures[selectedMeasureType].length"
        :measureData="allMeasures[selectedMeasureType]"
        :measurementType="selectedMeasureType"
    />
    <p v-else style="text-align:center; margin-top:1em;">
        Nessun dato disponibile per {{ selectedMeasureType.toLowerCase() }}.
    </p>
</div>
</template>

<style>
</style>