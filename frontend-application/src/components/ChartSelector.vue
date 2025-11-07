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
    computed: {
        iconEntries(): [MeasureType, string][] {
            return Object.entries(this.icons) as [MeasureType, string][];
        },
        topIcon(): [MeasureType, string] | null {
            return this.iconEntries.length % 2 === 1 
                ? this.iconEntries[Math.floor(this.iconEntries.length / 2)]
                : null;
        },
        leftIcons(): [MeasureType, string][] {
            const mid = Math.floor(this.iconEntries.length / 2);
            return this.iconEntries.slice(0, mid);
        },
        rightIcons(): [MeasureType, string][] {
            const mid = Math.floor(this.iconEntries.length / 2) + (this.topIcon ? 1 : 0);
            return this.iconEntries.slice(mid);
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
<IonFab vertical="bottom" horizontal="center">
    <IonFabButton>
        <IonIcon :icon="swap"></IonIcon>
    </IonFabButton>
    
    <!-- Left side -->
    <IonFabList side="start">
        <IonFabButton
            v-for="[type, icon] in leftIcons"
            :key="type"
            @click="select(type)"
        >
            <IonIcon :icon="icon" />
        </IonFabButton>
    </IonFabList>

    <!-- Right side -->
    <IonFabList side="end">
        <IonFabButton
            v-for="[type, icon] in rightIcons"
            :key="type"
            @click="select(type)"
        >
            <IonIcon :icon="icon" />
        </IonFabButton>
    </IonFabList>

    <!-- Top (single) -->
    <IonFabList v-if="topIcon" side="top">
        <IonFabButton @click="select(topIcon[0])">
            <IonIcon :icon="topIcon[1]" />
        </IonFabButton>
    </IonFabList>
</IonFab>
</template>

<style scoped>
</style>