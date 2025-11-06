<script lang="ts">
import { defineComponent, useSlots} from 'vue'
import { warningOutline, checkmarkOutline, alertCircleOutline } from 'ionicons/icons';
import { IonIcon } from '@ionic/vue';

export default defineComponent({
    name: 'SeverityIcon',
    components: {
        IonIcon,
    },
    data() {
        return {
            warningOutline: warningOutline,
            checkmarkOutline: checkmarkOutline,
            alertOutline: alertCircleOutline,
        }
    },
    props: {
        severity: {
            type: String,
            required: true,
            default: () => 'success',
            validator: (value: string) => {
                return ['success', 'warning', 'danger'].includes(value)
            }
        },
        slot: {
            type: String
        }
    }
})
</script>

<template>
    <IonIcon 
        :color="severity" 
        aria-hidden="true" 
        :icon="
            severity === 'success'
            ? checkmarkOutline
                : severity === 'warning'
                    ? alertOutline
                    : warningOutline " 
        :slot="slot">
    </IonIcon>
</template>