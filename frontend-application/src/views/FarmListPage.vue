<script lang="ts">
import { defineComponent } from 'vue';
import FarmList from '@/components/FarmList.vue';
import Navbar from '@/components/Navbar.vue';
import { IonContent, IonPage } from '@ionic/vue';

export default defineComponent({
    name: 'FarmListPage',
    components: {
        FarmList,
        Navbar,
        IonPage,
        IonContent
    }
})
</script>

<template>
    <IonPage>
        <Navbar page-on="farm-list"></Navbar>
        <IonContent>
            <FarmList></FarmList>
        </IonContent>
    </IonPage>
</template>

<style scoped>
</style>