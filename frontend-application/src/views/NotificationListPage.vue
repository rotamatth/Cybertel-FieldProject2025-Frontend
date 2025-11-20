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
    IonBackButton,
    IonPage,
    IonBadge
} from '@ionic/vue';
import { chevronBack } from 'ionicons/icons';
import { notifications } from 'ionicons/icons';
import { defineComponent } from 'vue';
import { getAllNotifications, NotificationData } from '@/services/notifications';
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
        IonBackButton,
        IonPage,
        IonBadge
    },
    data() {
        return {
            notifications: [] as NotificationData[],
            back: chevronBack,
            notificationLoaded: false,
            readNotifications: {} as Record<string, boolean>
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
                if(!notification.read && this.readNotifications[notification.notificationDid] === undefined) notList.push(notification)
            })
            return notList
        },
        allNotificationNumber(): Number {
            return this.notifications.length
        },
        toBeReadNotificationNumber(): Number {
            return this.notificationsToBeRead.length
        }
    },
    methods: {
        updateRead(did: string) {
            this.readNotifications = {
                ...this.readNotifications,
                [did]: true
            };
        }

    }
})
</script>

<template>
    <IonPage>
        <IonHeader>
            <IonToolbar>
                <IonButtons slot="start">
                    <IonBackButton :icon="back"/>
                </IonButtons>
                <IonTitle>
                    Notifiche
                </IonTitle>
            </IonToolbar>
            <IonSegment>
                <IonSegmentButton value="daLeggere" content-id="daLeggere">
                    <IonLabel>
                        Da Leggere (<span>{{ toBeReadNotificationNumber }}</span>)
                    </IonLabel>
                </IonSegmentButton>
                <IonSegmentButton value="tutte" content-id="tutte">
                    <IonLabel>
                        Tutte (<span>{{ allNotificationNumber }}</span>)
                    </IonLabel>
                </IonSegmentButton>
            </IonSegment>
        </IonHeader>
        <IonSegmentView>
            <IonSegmentContent id="daLeggere">
                <NotificationList 
                    v-if="toBeReadNotificationNumber !== 0" 
                    :notifications="notificationsToBeRead"
                    @remove="updateRead"
                />
                <IonLabel v-else>
                    Non hai notifiche da leggere al momento!
                </IonLabel>
            </IonSegmentContent>
            <IonSegmentContent id="tutte">
                <NotificationList 
                    v-if="allNotificationNumber !== 0" 
                    :notifications="notifications" 
                    :onAllPage="true"
                />
                <IonLabel v-else>
                    Non hai ancora recevuto nessuna notifica
                </IonLabel>
            </IonSegmentContent>
        </IonSegmentView>
    </IonPage>
</template>

<style scoped>
</style>