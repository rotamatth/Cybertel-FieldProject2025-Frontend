<script lang="ts">
import {defineComponent} from 'vue'
import { IonIcon, IonLabel, IonItem } from '@ionic/vue';
import { warningOutline } from 'ionicons/icons';

export default defineComponent({
    name: 'Notification',
    components: {
        IonIcon,
        IonLabel,
        IonItem
    },
    data() {
        return {
            warningOutline: warningOutline
        }
    },
    props: {
        title: {
            type: String,
            required: true,
            default: () => 'Titolo notifica'
        },
        content: {
            type: String,
            required: true,
            default: () => 'Contenuto abbreviato notifica'
        },
        severity: {
            type: String,
            required: true,
            default: () => 'success',
            validator: (value: string) => {
                return ['success', 'warning', 'danger'].includes(value)
            }
        },
    }
})
</script>

<template>
<IonItem :color="severity" detail="true" button>
    <IonIcon aria-hidden="true" :icon="warningOutline" slot="start"></IonIcon>
    <IonLabel>
        <h3>{{ title }}</h3>
        <p>{{ content }}</p>
    </IonLabel>
</IonItem>
</template>

<style scoped>
</style>