<script lang="ts">
import { defineComponent } from 'vue'
import { IonButton, IonIcon, IonPopover, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonBadge } from '@ionic/vue';
import { notificationsOutline, warningOutline } from 'ionicons/icons';
import Notification from './Notification.vue';
import { getAllNotificationsToBeRead, NotificationData } from '@/services/notifications';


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
        Notification,
        IonBadge
    },
    data() {
        return {
            notificationsOutline: notificationsOutline,
            warningOutline: warningOutline,
            notifications: [] as NotificationData[],
        }
    },
    computed: {
        badgeColor() {
            let severities = ['success', 'warning', 'danger'];
            let mappedNotifications = this.notifications.map(
                a => severities.indexOf(a.severity)
            )
            mappedNotifications.sort((a, b) => b - a)
            return severities[mappedNotifications[0]]
        }
    },
    async mounted() {
        this.notifications = await getAllNotificationsToBeRead();
    }
})
</script>

<template>
<IonButton id="notifications-trigger" aria-label="Notifications">
    <div class="icon-with-badge">
        <IonIcon slot="icon-only" :icon="notificationsOutline"></IonIcon>
        <IonBadge :color=badgeColor>{{ notifications.length }}</IonBadge>
    </div>
</IonButton>
<IonPopover trigger="notifications-trigger" trigger-action="click">
    <IonList v-if="notifications.length !== 0" :inset="true">
        <IonListHeader color="light">
            <IonLabel>Notifiche</IonLabel>
            <IonButton>Vedi tutte</IonButton>
        </IonListHeader>
        <Notification 
            v-for="(notification, index) in notifications.slice(0, 5)" 
            :title="notification.title" 
            :content="notification.content" 
            :severity="notification.severity" 
            :sensor-name="notification.sensorName"
            :timestamp="notification.timestamp"
        />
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

.icon-with-badge {
  position: relative;
  display: inline-block;
}

.icon-with-badge ion-badge {
  position: absolute;
  top: -4px;    /* adjust as needed */
  right: -4px;  /* adjust as needed */
  font-size: 0.6rem;
  border-radius: 50%;
  padding: 2px 5px;
}

</style>