<script lang="ts">
import {defineComponent, PropType} from 'vue'
import { IonButton, IonIcon, IonPopover, IonContent, IonList, IonListHeader, IonLabel, IonItem } from '@ionic/vue';
import { notificationsOutline, warningOutline } from 'ionicons/icons';
import Notification from './Notification.vue';

class NotificationData {
    severity: string;
    title: string;
    content: string;
    sensorName: string;

    public constructor(severity: string, title: string, content: string, sensorName: string){
        if(!(severity === 'success' || severity === 'warning' || severity === 'danger')){
            throw new Error(`Severity: '${severity}' not admitted`)
        }
        this.severity = severity
        this.title = title;
        this.content = content;
        this.sensorName = sensorName;
    }
}


export default defineComponent({
    name: 'NotificationList',
    components: {
        IonButton,
        IonIcon,
        IonPopover,
        IonContent,
        IonList,
        IonListHeader,
        IonLabel,
        IonItem,
        Notification
    },
    data() {
        return {
            notificationsOutline: notificationsOutline,
            warningOutline: warningOutline
        }
    },
    props: {
        notifications: {
            type: Array as PropType<NotificationData[]>,
            required: true,
            default: () => []
        }
    }
})
</script>

<template>
<IonButton id="notifications-trigger" aria-label="Notifications">
    <IonIcon slot="icon-only" :icon="notificationsOutline"></IonIcon>
</IonButton>
<IonPopover trigger="notifications-trigger" trigger-action="click">
    <IonList v-if="notifications.length !== 0" :inset="true">
        <IonListHeader color="light">
            <IonLabel>Notifiche</IonLabel>
            <IonButton>Vedi tutte</IonButton>
        </IonListHeader>
        <Notification v-for="(notification, index) in notifications" :title="notification.title" :content="notification.content" :severity="notification.severity" :sensor-name="notification.sensorName"></Notification>
    </IonList>
    <IonContent v-else class="ion-padding">
        <IonLabel>
            Non ci sono notifiche al momento
        </IonLabel>
    </IonContent>
</IonPopover>
</template>

<style scoped>
ion-popover {
    --width:90%;
}
</style>