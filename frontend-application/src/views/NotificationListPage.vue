<script lang="ts">
import { 
    IonContent, 
    IonLabel, 
    IonSegment, 
    IonSegmentButton, 
    IonSegmentView, 
    IonSegmentContent, 
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonButtons,
    IonBackButton
} from '@ionic/vue';
import { chevronBack } from 'ionicons/icons';
import { notifications } from 'ionicons/icons';
import { defineComponent } from 'vue';
import { getAllNotifications, getAllNotificationsToBeRead, NotificationData } from '@/services/notifications';
import NotificationList from '@/components/NotificationList.vue';

export default defineComponent({
    name: 'NotificationListPage',
    components: {
        IonSegment,
        IonSegmentButton,
        IonSegmentView,
        IonSegmentContent,
        IonLabel,
        IonHeader,
        IonToolbar,
        IonTitle,
        IonButtons,
        IonContent,
        NotificationList,
        IonBackButton
    },
    data() {
        return {
            notifications: [] as NotificationData[],
            back: chevronBack,
            notificationLoaded: false
        }
    },
    async mounted() {
        this.notifications = await getAllNotifications();
        this.notificationLoaded = true;
    },
    computed: {
        notificationsToBeRead(): NotificationData[]{
            let notList: NotificationData[] = [];
            this.notifications.forEach(notification => {
                if(!notification.read) notList.push(notification)
            })
            return notList
        },
        allNotificationNumber(): Number {
            return notifications.length
        },
        toBeReadNotificationNumber(): Number {
            return this.notificationsToBeRead.length
        }
    }
})
</script>

<template>
    <IonHeader>
        <IonToolbar>
            <IonButtons slot="start">
                <IonBackButton :icon="back"/>
            </IonButtons>
            <IonTitle>
                Notifiche
            </IonTitle>
        </IonToolbar>
    </IonHeader>
    <IonSegment :disabled="notifications.length === 0">
        <IonSegmentButton value="da_leggere" content-id="da_leggere">
            <IonLabel>Da Leggere (<span>{{ toBeReadNotificationNumber }}</span>)</IonLabel>
        </IonSegmentButton>
        <IonSegmentButton value="tutte" content-id="tutte">
            <IonLabel>Tutte</IonLabel>
        </IonSegmentButton>
    </IonSegment>
    <IonSegmentView v-if="notificationLoaded">
        <IonSegmentContent id="da_leggere">
            <NotificationList 
                v-if="toBeReadNotificationNumber !== 0" 
                :notifications="notificationsToBeRead"
            />
            <IonLabel v-else>
                Non hai notifiche da leggere al momento!
            </IonLabel>
        </IonSegmentContent>
        <IonSegmentContent id="tutte">
            <NotificationList 
                v-if="allNotificationNumber !== 0" 
                :notifications="notifications" 
                :on-all-page="true"
            />
            <IonLabel v-else>
                Non hai ancora recevuto nessuna notifica
            </IonLabel>
        </IonSegmentContent>
    </IonSegmentView>
</template>