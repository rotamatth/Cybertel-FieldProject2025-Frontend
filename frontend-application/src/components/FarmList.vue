<script lang="ts">
import { defineComponent } from 'vue';
import { Router, useRouter } from 'vue-router';
import { 
    IonList, 
    IonListHeader, 
    IonItem, 
    IonCard, 
    IonCardContent, 
    IonCardHeader, 
    IonItemOption, 
    IonItemSliding, 
    IonItemOptions, 
    IonIcon,
    IonCardTitle,
    IonLabel,
    IonSpinner
} from '@ionic/vue';
import { FarmData, getFarmList } from '@/services/farm';
import { trash, createOutline, pencil, caretForwardOutline } from 'ionicons/icons';
import FormButton from './FormButton.vue';

export default defineComponent({
    name: 'FarmList',
    components: {
        IonList, 
        IonListHeader, 
        IonItem, 
        IonCard, 
        IonCardContent, 
        IonCardHeader, 
        IonItemOption, 
        IonItemSliding, 
        IonItemOptions,
        IonCardTitle,
        FormButton,
        IonLabel,
        IonSpinner,
        IonIcon
    },
    data(){
        return {
            farms: [] as FarmData[],
            presentingElement: undefined as HTMLElement | undefined,
            trash: trash,
            createOutline: createOutline,
            pencil: pencil,
            caretForwardOutline: caretForwardOutline,
            farms_loaded: false
        }
    },
    setup() {
        const router = useRouter();
        return { router };
    },
    async mounted() {
        this.farms = await getFarmList();
        this.farms_loaded = true
    },
    methods: {
        goToDashboard(farm: FarmData) {
            this.router.push({
                name: 'FarmDashboard',
                params: { farm_uuid: farm.farmUuid },
                query: {
                    farmName: farm.farmName,
                    latitude: farm.latitude,
                    longitude: farm.longitude
                }
            })
        }
    }
})
</script>

<template>
<IonList>
    <IonListHeader>
        <IonLabel>
            <h1>Le mie fattorie</h1>
        </IonLabel>
    </IonListHeader>
    <div v-if="farms_loaded">
        <IonItemSliding v-if="farms.length !== 0" v-for="farm in farms">
            <IonItem 
                button 
                :detail="true" 
                :detailIcon="caretForwardOutline" 
                @click="goToDashboard(farm)"
            >
                <IonLabel>
                    <h2>{{ farm.farmName }}</h2>
                    <p>
                        Longitudine: {{ farm.longitude }}
                        <br/>
                        Latitudine: {{ farm.latitude }}
                    </p>
                </IonLabel>
            </IonItem>
            <IonItemOptions>
                <IonItemOption color="transparent">
                    <IonIcon slot="icon-only" color="primary" :icon="pencil"/>
                </IonItemOption>
                <IonItemOption color="transparent">
                    <IonIcon slot="icon-only" color="danger" :icon="trash"/>
                </IonItemOption>
            </IonItemOptions>
        </IonItemSliding>
        <div class="no-farm-div" v-else>
            <p>Non hai fattorie al momento...</p>
            <FormButton label="Nuova Fattoria" color="primary" :icon="createOutline"></FormButton>
        </div>
    </div>
    <div v-else class="spinner-div">
        <IonSpinner name="dots"></IonSpinner>
    </div>
    
</IonList>
</template>

<style scoped>
.no-farm-div {
    display: flex;
    flex-direction: column;
    padding: 1em;
    align-items: center;
    justify-content: center;
}

.item-option-color {
    --color: transparent;
}

.spinner-div{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

ion-spinner {
    width: 100px;
    height: 100px;
}
</style>