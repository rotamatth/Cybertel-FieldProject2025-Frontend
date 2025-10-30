<script lang="ts">
import { IonFab, IonFabButton, IonIcon } from '@ionic/vue';
import { thermometerOutline, water } from 'ionicons/icons';
import { defineComponent } from 'vue';
import pressureIcon from '@/assets/pressure-svgrepo-com.svg';
import salinityIcon from '@/assets/salt-svgrepo-com.svg';
import nitrogen from '@/assets/nitrogen-svgrepo-com.svg';

export default defineComponent({
    name: "ChartSelector",
    components: {
        IonFab,
        IonFabButton,
        IonIcon
    },
    data() {
        return {
            thermometerOutline: thermometerOutline,
            pressureOutline: pressureIcon,
            salinityOutline: salinityIcon,
            humidityOutline: water,
            nitrogenOutline: nitrogen,
        }
    }
})
</script>

<template>

</template>

<style scoped>
</style>