<script lang="ts">
import { IonFab, IonFabButton, IonIcon, IonFabList } from '@ionic/vue';
import { thermometerOutline, water, flashOutline, swapHorizontalOutline } from 'ionicons/icons';
import { defineComponent } from 'vue';
import phosphorus from '@/assets/phosphorus.svg';
import salinityIcon from '@/assets/salt-svgrepo-com.svg';
import nitrogen from '@/assets/nitrogen-svgrepo-com.svg';
import potassium from '@/assets/potassium.svg';
import ph from '@/assets/ph.svg'; 
import { MeasureType } from '@/services/measure';

export default defineComponent({
    name: "ChartSelector",
    components: {
        IonFab,
        IonFabButton,
        IonFabList,
        IonIcon
    },
    emits: ['selectType'],
    data() {
        return {
            icons: {
                Temperatura: thermometerOutline,
                Umidità: water,
                Salinità: salinityIcon,
                Azoto: nitrogen,
                Potassio: potassium,
                Fosforo: phosphorus,
                Conducibilità: flashOutline,
                Ph: ph,
            },
            swap: swapHorizontalOutline
        };
    },
    computed: {
        iconEntries(): [MeasureType, string][] {
            return Object.entries(this.icons) as [MeasureType, string][];
        }
    },
    methods: {
        select(type: MeasureType) {
            this.$emit('selectType', type);
        }
    }
})
</script>

<template>
<IonFab horizontal="end" vertical="bottom" slot="fixed">
    <IonFabButton>
        <IonIcon :icon="swap"></IonIcon>
    </IonFabButton>
    
    <IonFabList side="top">
        <IonFabButton
            v-for="[type, icon] in iconEntries"
            :key="type"
            @click="select(type)"
        >
            <IonIcon :icon="icon" />
        </IonFabButton>
    </IonFabList>
</IonFab>
</template>

<style scoped>
</style>