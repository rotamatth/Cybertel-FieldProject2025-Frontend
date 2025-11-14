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
    IonPopover,
    IonInput,
    IonContent
} from '@ionic/vue';
import { FarmData, getFarmList } from '@/services/farm';
import { trash, createOutline, pencil, caretForwardOutline, saveOutline, close, checkmark } from 'ionicons/icons';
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
        IonPopover,
        IonContent,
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
            checkmark: checkmark,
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
            this.editName = farm.farmName;
        },

        async saveFarmName(farm: FarmData) {
            await farm.updateFarmName(this.editName);
            farm.farmName = this.editName; 
            this.editingFarmUuid = null;
        },

        cancelEditing() {
            this.editingFarmUuid = null;
        },

        closeSliding(uuid: string) {
            const sliding = this.slidingItems[uuid];

            if (sliding?.$el && typeof sliding.$el.close === "function") {
                sliding.$el.close();
            }
        },

        async dismissPopover(uuid: string, ev: Event) {
            const popover = (ev.target as HTMLElement)?.closest('ion-popover') as any;

            if (popover && typeof popover.dismiss === 'function') {
                await popover.dismiss();
            }

            this.closeSliding(uuid);
        },

        async deleteFarm(farm: FarmData, idx: number, ev: Event) {
            await farm.deleteFarm();
            const first_half = this.farms.slice(0, idx);
            const second_half = this.farms.slice(idx + 1, this.farms.length);
            this.farms = first_half.concat(second_half);
            await this.dismissPopover(farm.farmUuid, ev);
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
            v-for="(farm, idx) in farms"
            :key="farm.farmUuid"
            :ref="el => slidingItems[farm.farmUuid] = el"
        >
            <IonItem 
                :button="!(editingFarmUuid !== null && editingFarmUuid === farm.farmUuid)" 
                :detail="true" 
                :detailIcon="caretForwardOutline" 
                @click="goToDashboard(farm)"
            >
                <div class="farm-entry">
                    <IonInput 
                        v-if="editingFarmUuid !== null && editingFarmUuid === farm.farmUuid" 
                        label="Modifica nome della fattoria" 
                        label-placement="stacked" 
                        placeholder="Enter text"
                        v-model="editName"
                        :clear-on-edit="true"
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
                </div>
            </IonItem>
            <IonItemOptions>
                <IonItemOption color="transparent">
                    <IonIcon slot="icon-only" color="primary" :icon="pencil" @click.stop="startEditing(farm)"/>
                </IonItemOption>
                <IonItemOption :id="'open-sure-popover-' + farm.farmUuid" color="transparent">
                    <IonIcon slot="icon-only" color="danger" :icon="trash"/>
                </IonItemOption>
                <IonPopover :trigger="'open-sure-popover-' + farm.farmUuid" trigger-action="click">
                    <IonContent class="ion-padding">
                        <strong>Sei sicuro?</strong>
                        <br/> 
                        L'operazione non è reversibile e perderai tutti i dati 
                        relativi a questa fattoria!
                        <div class="pop-over-buttons">
                            <IonButton fill="clear" slot="end" aria-label="Sono sicuro"  @click.stop="deleteFarm(farm, idx, $event)">
                                <IonIcon slot="icon-only" color="primary" :icon="checkmark"/>
                            </IonButton>
                            <IonButton fill="clear" slot="end" aria-label="Annulla" @click.stop="dismissPopover(farm.farmUuid, $event)">
                                <IonIcon slot="icon-only" color="danger" :icon="close"/>
                            </IonButton>
                        </div>
                    </IonContent>
                </IonPopover>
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

.farm-entry {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
}

.pop-over-buttons {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
}
</style>