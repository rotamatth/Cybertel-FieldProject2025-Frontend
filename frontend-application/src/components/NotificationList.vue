<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { 
    IonButton, 
    IonPopover, 
    IonContent, 
    IonList, 
    IonListHeader, 
    IonLabel, 
    IonItem, 
    IonBadge, 
    IonItemSliding,
    IonItemOption,
    IonItemOptions,
    IonIcon
} from '@ionic/vue';
import { checkmark } from 'ionicons/icons';
import Notification from './Notification.vue';
import { NotificationData } from '@/services/notifications';


export default defineComponent({
    name: 'NotificationList',
    components: {
        IonButton,
        IonPopover,
        IonContent,
        IonList,
        IonListHeader,
        IonLabel,
        IonItem,
        Notification,
        IonBadge,
        IonItemSliding,
        IonItemOption,
        IonItemOptions,
        IonIcon
    },
    props: {
        notifications: {
            type: Array as PropType<NotificationData[]>,
            required: true
        },
        onAllPage: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            checkmark: checkmark
        }
    },
    methods: {
        async markAsRead(notification: NotificationData) {
            await notification.markAsRead()
        }
    }
})
</script>

<template>
    <IonList v-if="notifications.length !== 0" :inset="true">
        <IonItemSliding 
            v-for="notification in notifications"
        >
            <Notification
                :title="notification.title" 
                :content="notification.content" 
                :severity="notification.severity" 
                :sensor-name="notification.sensorName"
                :timestamp="notification.timestamp"
            />
            <IonItemOptions>
                <IonItemOption color="transparent" @click.stop="markAsRead(notification)">
                    <IonIcon slot="end" :icon="checkmark" color="primary"></IonIcon>
                    <IonLabel color="primary">Marca come letta</IonLabel>
                </IonItemOption>
            </IonItemOptions>
        </IonItemSliding>
    </IonList>
</template>

<style scoped>
ion-popover {
    --width:90%;
}
</style>