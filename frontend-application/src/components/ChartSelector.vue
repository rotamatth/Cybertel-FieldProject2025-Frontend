<script lang="ts">
import { IonFab, IonFabButton, IonIcon, IonFabList } from '@ionic/vue';
import { thermometerOutline, water, flashOutline, swapHorizontalOutline } from 'ionicons/icons';
import { defineComponent } from 'vue';
import pressureIcon from '@/assets/pressure-svgrepo-com.svg';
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
                Fosforo: ph,
                Conducibilità: flashOutline
            },
            swap: swapHorizontalOutline
        };
    },
    methods: {
        select(type: MeasureType) {
            this.$emit('selectType', type);
        }
    }
})
</script>

<template>
<IonFab slot="fixed" vertical="top" horizontal="end">
    <IonFabButton>
        <IonIcon :icon="swap"></IonIcon>
    </IonFabButton>
    <IonFabList side="bottom">
        <IonFabButton
        v-for="(icon, type) in icons"
        :key="type"
        @click="select(type as MeasureType)"
        >
            <IonIcon :icon="icon" />
        </IonFabButton>
    </IonFabList>
</IonFab>
</template>

<style scoped>
</style>