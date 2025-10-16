<script lang="ts">
import {defineComponent} from 'vue'
import { IonButton, IonIcon, IonHeader, IonToolbar, IonButtons, IonFab, IonFabButton, IonFabList } from '@ionic/vue';
import { personOutline, notificationsOutline, addOutline, homeOutline } from 'ionicons/icons';
import NotificationList from './NotificationList.vue';
import sensorIcon from '@/assets/xfce-sensors-svgrepo-com.svg';
import farmIcon from '@/assets/farm-svgrepo-com.svg'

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
        IonFabList
    },
    data() {
        return {
            personOutline: personOutline,
            notificationsOutline: notificationsOutline,
            add: addOutline,
            home: homeOutline,
            farmIcon: farmIcon,
            sensorIcon: sensorIcon
        }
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
                    <IonFabButton href="/new_sensor">
                        <IonIcon :src="sensorIcon"></IonIcon>
                    </IonFabButton>
                    <IonFabButton href="/new_farm">
                        <IonIcon :src="farmIcon"></IonIcon>
                    </IonFabButton>
                </IonFabList>
            </IonFab>
        </IonButtons>
        <IonButtons slot="end">
            <IonButton aria-label="Home" href="/farms" router-direction="forward">
                <IonIcon slot="icon-only" :src="farmIcon"></IonIcon>
            </IonButton>
            <NotificationList :notifications="[
                {title: 'Tutto ok', severity: 'success', content:'Notifica non grave', sensorName:'Sensore Albero di Mele'},
                {title: 'Meh', severity: 'warning', content:'Notifica non troppo grave', sensorName:'Sensore Albero di Pere'},
                {title: 'SONO GUAI', severity: 'danger', content:'Notifica GRAVE', sensorName:'Sensore Lattuga'}
            ]"></NotificationList>
            <IonButton aria-label="Profile" href="/me" router-direction="forward">
                <IonIcon slot="icon-only" :icon="personOutline"></IonIcon>
            </IonButton>
        </IonButtons>
    </IonToolbar>
</IonHeader>
</template>

<style scoped>
</style>