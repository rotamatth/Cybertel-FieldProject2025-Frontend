<script lang="ts">
import { defineComponent } from 'vue';
import { useRouter } from 'vue-router';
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
    IonSpinner,
    IonButton,
    IonInput
} from '@ionic/vue';
import { FarmData, getFarmList, updateFarmName } from '@/services/farm';
import { trash, createOutline, pencil, caretForwardOutline, saveOutline, close } from 'ionicons/icons';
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
        IonInput,
        IonButton,
        IonIcon
    },
    data(){
        return {
            farms: [] as FarmData[],
            presentingElement: undefined as HTMLElement | undefined,
            trash: trash,
            createOutline: createOutline,
            pencil: pencil,
            close: close,
            saveOutline: saveOutline,
            caretForwardOutline: caretForwardOutline,
            farms_loaded: false,
            editingFarmUuid: null as string | null,
            editName: "",
            slidingItems: {} as Record<string, HTMLIonItemSlidingElement>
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
            if(this.editingFarmUuid !== null) {
                return
            }
            this.router.push({
                name: 'FarmDashboard',
                params: { farm_uuid: farm.farmUuid },
                query: {
                    farmName: farm.farmName,
                    latitude: farm.latitude,
                    longitude: farm.longitude
                }
            })
        },
        
        startEditing(farm: FarmData) {
            this.closeSliding(farm.farmUuid);
            this.editingFarmUuid = farm.farmUuid;
        },

        async saveFarmName(farm: FarmData) {
            await updateFarmName(farm.farmUuid, this.editName);
            this.editingFarmUuid = null;
            this.farms_loaded = false;
            this.farms = await getFarmList();
            this.farms_loaded = true;
        },

        cancelEditing() {
            this.editingFarmUuid = null;
        },

        closeSliding(uuid: string) {
            const sliding = this.slidingItems[uuid];

            if (sliding?.$el && typeof sliding.$el.close === "function") {
                sliding.$el.close();
            }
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
        <IonItemSliding 
            v-if="farms.length !== 0" 
            v-for="farm in farms"
            :key="farm.farmUuid"
            :ref="el => slidingItems[farm.farmUuid] = el"
        >
            <IonItem 
                button 
                :detail="true" 
                :detailIcon="caretForwardOutline" 
                @click="goToDashboard(farm)"
            >
                <IonInput 
                    v-if="editingFarmUuid !== null && editingFarmUuid === farm.farmUuid" 
                    label="Modifica nome della fattoria" 
                    label-placement="stacked" 
                    placeholder="Enter text"
                    v-model="editName"
                    :clear-on-edit="true"
                    :value="farm.farmName"
                >
                    <IonButton fill="clear" slot="end" aria-label="salva" @click.stop="saveFarmName(farm)">
                        <IonIcon slot="icon-only" color="primary" :icon="saveOutline"/>
                    </IonButton>
                    <IonButton fill="clear" slot="end" aria-label="annulla" @click.stop="cancelEditing()">
                        <IonIcon slot="icon-only" color="danger" :icon="close"/>
                    </IonButton>
                </IonInput>
                <IonLabel>
                    <h2 v-if="!(editingFarmUuid !== null && editingFarmUuid === farm.farmUuid)">{{ farm.farmName }}</h2>
                    <p>
                        Longitudine: {{ farm.longitude }}
                        <br/>
                        Latitudine: {{ farm.latitude }}
                    </p>
                </IonLabel>
            </IonItem>
            <IonItemOptions>
                <IonItemOption color="transparent">
                    <IonIcon slot="icon-only" color="primary" :icon="pencil" @click.stop="startEditing(farm)"/>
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