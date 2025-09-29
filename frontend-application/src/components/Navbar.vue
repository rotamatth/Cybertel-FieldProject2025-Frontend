<script lang="ts">
import {defineComponent} from 'vue'
import { IonButton, IonIcon, IonHeader, IonToolbar, IonButtons, IonFab, IonFabButton } from '@ionic/vue';
import { personOutline, notificationsOutline, addOutline } from 'ionicons/icons';
import NotificationList from './NotificationList.vue';

export default defineComponent({
    name: 'Navbar',
    components: {
        IonButton,
        IonIcon,
        IonHeader,
        IonToolbar,
        IonButtons,
        NotificationList
    },
    data() {
        return {
            personOutline: personOutline,
            notificationsOutline: notificationsOutline,
            add: addOutline
        }
    }
})
</script>

<template>
<IonHeader>
    <IonToolbar>
        <IonButtons slot="start">
            <IonButton fill="solid" shape="round" color="primary" aria-label="Add">
                <IonIcon slot="icon-only" :icon="add"></IonIcon>
            </IonButton>
        </IonButtons>
        <IonButtons slot="end">
            <NotificationList :notifications="[
                {title: 'Tutto ok', severity: 'success', content:'Notifica non grave', sensorName:'Sensore Albero di Mele'},
                {title: 'Meh', severity: 'warning', content:'Notifica non troppo grave', sensorName:'Sensore Albero di Pere'},
                {title: 'SONO GUAI', severity: 'danger', content:'Notifica GRAVE', sensorName:'Sensore Lattuga'}
            ]"></NotificationList>
            <IonButton aria-label="Profile">
                <IonIcon slot="icon-only" :icon="personOutline"></IonIcon>
            </IonButton>
        </IonButtons>
    </IonToolbar>
</IonHeader>
</template>

<style scoped>
</style>