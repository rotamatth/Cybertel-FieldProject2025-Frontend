<script lang="ts">
import {computed, defineComponent} from 'vue'
import { IonIcon, IonLabel, IonItem, IonNote, IonText } from '@ionic/vue';
import { warningOutline, checkmarkOutline, alertCircleOutline, chevronForwardOutline } from 'ionicons/icons';

export default defineComponent({
    name: 'Notification',
    components: {
        IonIcon,
        IonLabel,
        IonItem,
        IonNote,
        IonText
    },
    data() {
        return {
            warningOutline: warningOutline,
            checkmarkOutline: checkmarkOutline,
            alertOutline: alertCircleOutline,
            chevronForward: chevronForwardOutline
        }
    },
    setup(props) {
        const truncatedContent = computed(() => {
            return props.content.length > 200
                ? props.content.slice(0, 200) + '…'
                : props.content
        })

        return { truncatedContent }
    },
    props: {
        title: {
            type: String,
            required: true,
            default: () => 'Titolo notifica'
        },
        sensorName: {
            type: String,
            required: true,
            default: () => 'Nome del sensore'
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
        // time: {
        //     type: Date,
        //     required: true,
        //     default: () => Date(),
        // }
    }
})
</script>

<template>
<IonItem button>
    <IonIcon 
        :color="severity" 
        aria-hidden="true" 
        :icon="
            severity === 'success'
            ? checkmarkOutline
                : severity === 'warning'
                    ? alertOutline
                    : warningOutline " 
        slot="start">
    </IonIcon>
    <IonLabel>
        <strong>{{ title }}</strong>
        <IonText>{{ sensorName }}</IonText><br />
        <IonNote>{{ truncatedContent }}</IonNote>
    </IonLabel>
    <div class="metadata-end-wrapper" slot="end">
        <IonNote color="medium">03:44</IonNote>
        <IonIcon color="medium" :icon="chevronForward"></IonIcon>
    </div>
</IonItem>
</template>

<style scoped>
.metadata-end-wrapper {
    position: absolute;

    top: 10px;
    inset-inline-end: 10px;

    font-size: 0.8rem;

    display: flex;
    align-items: center;
}

ion-label strong {
    display: block;

    max-width: calc(100% - 60px);

    overflow: hidden;

    text-overflow: ellipsis;
}

ion-label ion-note {
    font-size: 0.9rem;
}
</style>