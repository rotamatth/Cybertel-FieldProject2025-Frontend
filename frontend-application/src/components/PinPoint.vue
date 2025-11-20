<script lang="ts">
import { defineComponent } from 'vue';
import { useRouter } from 'vue-router';
import { 
    IonIcon, 
    IonButton, 
    IonPopover, 
    IonContent, 
    IonList, 
    IonItem,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent
} from '@ionic/vue'; 
import { 
    locationSharp,
    sunnyOutline,
    cloudyOutline,
    rainyOutline,
    snowOutline,
    waterOutline,
    navigateOutline
} from 'ionicons/icons'; 
import { getSimpleMeteo } from '@/services/weather';

export class PinPointInfo {
    sensorId?: string;
    severity?: string;
    sensorName?: string;
    lastUpdate?: Date;
    latitude?: number;
    longitude?: number;
    farmUuid?: string;
    farmLatitude?: number;
    farmLongitude?: number;
    farmName?: string;

    public constructor(
        sensorId: string, 
        severity: string, 
        sensorName: string,
        lastUpdate: Date, 
        latitude: number,
        longitude: number,
        farmUuid: string,
        farmLatitude: number,
        farmLongitude: number,
        farmName: string
    ){
        this.sensorId = sensorId
        this.severity = severity
        this.sensorName = sensorName
        this.lastUpdate = lastUpdate
        this.latitude = latitude
        this.longitude = longitude
        this.farmUuid = farmUuid,
        this.farmLatitude = farmLatitude,
        this.farmLongitude = farmLongitude,
        this.farmName = farmName
    }
}

export default defineComponent({
    name: 'PinPoint',
    components: {
        IonIcon,
        IonButton,
        IonPopover,
        IonContent,
        IonList,
        IonItem,
        IonCard,
        IonCardHeader,
        IonCardTitle,
        IonCardSubtitle,
        IonCardContent
    },
    props: {
        pinPointInfo: {
            type: PinPointInfo,
            required: true
        },
        router: { 
            type: Object, 
            required: true 
        }
    },
    data() {
        return {
            locationSharp: locationSharp,
            sunnyOutline: sunnyOutline,
            cloudyOutline: cloudyOutline,
            rainyOutline: rainyOutline,
            snowOutline: snowOutline,
            waterOutline: waterOutline,
            navigateOutline: navigateOutline,
            meteoInfo: null as any
        }
    },
    async mounted() {
        this.meteoInfo = await getSimpleMeteo(this.pinPointInfo);
    },
    watch: {
        pinPointInfo: {
            immediate: true,
            deep: true,
            async handler(newVal) {
                this.meteoInfo = await getSimpleMeteo(newVal);
            }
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
        },
        windDirectionText(): string {
            if (!this.meteoInfo) return '';
            const dir = this.meteoInfo.current.wind_direction_10m;
            const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
            return dirs[Math.round(dir / 45) % 8];
        },
        formattedLastUpdate(): string {
            if (!this.pinPointInfo?.lastUpdate) return '';
            const date = new Date(this.pinPointInfo.lastUpdate);
            return new Intl.DateTimeFormat('it-IT', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }).format(date);
        }
    },
    methods: {
        async openFarmDashboard(ev: Event) {
            const popover = (ev.target as HTMLElement)?.closest('ion-popover') as any;

            if (popover && typeof popover.dismiss === 'function') {
                await popover.dismiss();
            }
            this.router.push({
                name: 'FarmDashboard',
                params: { farm_uuid: this.pinPointInfo.farmUuid },
                query: {
                    farmName: this.pinPointInfo.farmName,
                    latitude: this.pinPointInfo.farmLatitude,
                    longitude: this.pinPointInfo.farmLongitude,
                    selected_sensor_uuid: this.pinPointInfo.sensorId
                }
            });
        }
    }
})
</script>

<template>
<IonButton :id="`pin-${pinPointInfo.sensorId}`" fill="clear" aria-label="Pin">
    <IonIcon slot="icon-only" :icon="locationSharp" :color="pinPointInfo.severity" class="pinpoint-icon"></IonIcon>
</IonButton>
<IonPopover :trigger="`pin-${pinPointInfo.sensorId}`" side="top" alignment="center" class="popover-with-arrow">
    <IonCard>
        <IonCardHeader>
            <IonCardTitle>{{ pinPointInfo.sensorName }}</IonCardTitle>
            <IonCardSubtitle v-if="meteoInfo" class="weather-inline">
                <span class="weather-text">
                    <IonIcon :icon="weatherIcon"/>
                    {{ meteoInfo.current.temperature_2m.toFixed(1) }} °C
                </span>
                <span v-if="meteoInfo.current.precipitation > 0" class="weather-text">
                    <IonIcon :icon="waterOutline" class="small-icon" /> {{ meteoInfo.current.precipitation.toFixed(1) }} mm
                </span>
                <span class="weather-text">
                    Wind: {{ meteoInfo.current.wind_speed_10m.toFixed(1) }} km/h {{ windDirectionText }}
                    <IonIcon :icon="navigateOutline" class="small-icon rotate" :style="{ transform: `rotate(${meteoInfo.current.wind_direction_10m}deg)` }" />
                </span>
            </IonCardSubtitle>
        </IonCardHeader>
        <IonCardContent>
            Ultimo update: {{ formattedLastUpdate }}
        </IonCardContent>
        <IonButton fill="clear" @click.stop="openFarmDashboard($event)">Vedi tutto</IonButton>
    </IonCard>
</IonPopover>
</template>

<style scoped>
.pinpoint-icon {
  font-size: 50px;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.pinpoint-icon:hover {
  transform: scale(1.1);
}

.weather-inline {
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  gap: 0.5em;
  white-space: nowrap;
}

.popover-with-arrow::before {
  content: "";
  position: absolute;
  bottom: -8px; /* Adjust depending on popover position */
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 8px solid var(--ion-card-background, #fff);
  z-index: 10;
}

@media (prefers-color-scheme: dark) {
  .popover-with-arrow::before {
    border-top-color: var(--ion-color-step-100, #2b2b2b);
  }
}

.small-icon {
  font-size: 1rem;
  vertical-align: middle;
}

.weather-text {
  display: flex;
  align-items: center;
  gap: 0.2em;
}

.rotate {
  transition: transform 0.3s ease;
}
</style>