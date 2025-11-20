<script lang="ts">
import {defineComponent} from 'vue'
import { IonButton, IonIcon, IonHeader, IonToolbar, IonButtons, IonFab, IonFabButton, IonFabList, IonBadge } from '@ionic/vue';
import { 
    personOutline, 
    notificationsOutline, 
    addOutline, 
    homeOutline,
    mapOutline
} from 'ionicons/icons';
import NotificationList from './NotificationList.vue';
import sensorIcon from '@/assets/sensor-icon.svg';
import farmIcon from '@/assets/farm-icon.svg'
import { getAllNotificationsToBeRead, NotificationData } from '@/services/notifications';

export default defineComponent({
    name: 'Navbar',
    components: {
        IonButton,
        IonIcon,
        IonHeader,
        IonToolbar,
        IonButtons,
        NotificationList,
        IonFabButton,
        IonFab,
        IonFabList,
        IonBadge
    },
    props:{
        pageOn: {
            type: String,
            required: false
        }
    },
    data() {
        return {
            personOutline: personOutline,
            notificationsOutline: notificationsOutline,
            add: addOutline,
            home: homeOutline,
            farmIcon: farmIcon,
            sensorIcon: sensorIcon,
            mapOutline: mapOutline,
            notificationsToBeRead: 0,
            highestSeverity: 'success'
        }
    },
    async mounted() {
        const lst = await getAllNotificationsToBeRead();
        this.notificationsToBeRead = lst.length;

        lst.forEach((n) => {
            if (n.severity === 'danger') {
                this.highestSeverity = 'danger';
            } else if (n.severity === 'warning' && this.highestSeverity === 'success') {
                this.highestSeverity = 'warning';
            }
        });
    }
})
</script>

<template>
<IonHeader>
    <IonToolbar>
        <IonButtons slot="start">
            <IonFab>
                <IonFabButton size="small">
                    <IonIcon :icon="add"></IonIcon>
                </IonFabButton>
                <IonFabList side="end">
                    <IonFabButton href="/new/sensor">
                        <IonIcon :src="sensorIcon"></IonIcon>
                    </IonFabButton>
                    <IonFabButton href="/new/farm">
                        <IonIcon :src="farmIcon"></IonIcon>
                    </IonFabButton>
                </IonFabList>
            </IonFab>
        </IonButtons>
        <IonButtons slot="end">
            <IonButton v-if="!(pageOn === 'farm-list')" aria-label="Lista delle Fattorie" href="/farm_list" router-direction="forward">
                <IonIcon slot="icon-only" :src="farmIcon"></IonIcon>
            </IonButton>
            <IonButton v-else aria-label="Home" href="/home">
                <IonIcon slot="icon-only" :src="mapOutline"></IonIcon>
            </IonButton>
            <IonButton aria-label="Notifications" href="/notifications" router-direction="forward">
                <div class="icon-with-badge">
                    <IonIcon slot="icon-only" :icon="notificationsOutline"></IonIcon>
                    <IonBadge :color="highestSeverity">{{ notificationsToBeRead }}</IonBadge>
                </div>
            </IonButton>
            <IonButton aria-label="Profile" href="/me" router-direction="forward">
                <IonIcon slot="icon-only" :icon="personOutline"></IonIcon>
            </IonButton>
        </IonButtons>
    </IonToolbar>
</IonHeader>
</template>

<style scoped>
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