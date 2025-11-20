<script lang="ts">
import {computed, defineComponent} from 'vue'
import { IonIcon, IonLabel, IonItem, IonNote, IonText } from '@ionic/vue';
import { warningOutline, checkmarkOutline, alertCircleOutline, chevronForwardOutline } from 'ionicons/icons';
import SeverityIcon from './SeverityIcon.vue';

export default defineComponent({
    name: 'Notification',
    components: {
        IonIcon,
        IonLabel,
        IonItem,
        IonNote,
        IonText,
        SeverityIcon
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
        timestamp: {
            type: Date,
            required: true
        }
    },
    computed: {
        timeAgo(): string {
            const now = new Date()
            const time = new Date(this.timestamp)
            const diffMs = now.getTime() - time.getTime()
            const diffSeconds = Math.floor(diffMs / 1000)
            const diffMinutes = Math.floor(diffSeconds / 60)
            const diffHours = Math.floor(diffMinutes / 60)
            const diffDays = Math.floor(diffHours / 24)

            if (diffDays === 1) return 'ieri'
            if (diffDays > 1) return `${diffDays} giorni fa`
            if (diffDays >= 7 && diffDays <= 14) return `${diffDays % 7} settimana fa`
            if (diffDays > 14) return time.getDate().toString()
            if (diffHours >= 1) return `${diffHours} ore fa`
            if (diffMinutes >= 1) return `${diffMinutes} minuti fa`
            return `${diffSeconds} secondi fa`
        },
        singleTitle(): string {
            const title = this.title

            return title.substring(0, title.indexOf(' '))
        }
    }
})
</script>

<template>
<IonItem button>
    <SeverityIcon :severity="severity" slot="start"></SeverityIcon>
    <IonLabel>
        <strong>{{ singleTitle }}</strong>
        <IonText>{{ sensorName }}</IonText><br />
        <IonNote>{{ truncatedContent }}</IonNote>
    </IonLabel>
    <div class="metadata-end-wrapper" slot="end">
        <IonNote color="medium">{{ timeAgo }}</IonNote>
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