<script lang="ts">
import { defineComponent } from 'vue'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue'
import NewFarmForm from '@/components/NewFarmForm.vue';
import NewSensorForm from '@/components/NewSensorForm.vue';
import FormButton from '@/components/FormButton.vue';
import { FarmData } from '@/services/farm';

export default defineComponent({
  name: 'NewEntityPage',
  components: {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    NewFarmForm,
    NewSensorForm,
    FormButton
  },
  props: {
    type: {
      type: String,
      required: true,
      validator: (v: string) => ['farm', 'sensor'].includes(v)
    }
  },
  data() {
    return {
        formData: {} as Record<string, any>
    }
  },
  computed: {
    title(): string {
      return this.type === 'farm' ? 'Nuova fattoria' : 'Nuovo sensore'
    }
  },
  methods: {
    async submitForm() {
      if (this.type === 'farm') {
        const farm = new FarmData('', this.formData.name, 0, 0)
        await farm.createEntity()
        console.log('Farm created!')
      } else {
        // TODO: replace with your SensorData class once implemented
        console.log('Sensor form data:', this.formData)
      }
    }
  }
})
</script>

<template>
<IonPage>
  <IonHeader>
    <IonToolbar>
      <IonTitle>{{ title }}</IonTitle>
    </IonToolbar>
  </IonHeader>

  <IonContent class="ion-padding">
    <div class="container">
        <NewFarmForm v-if="type === 'farm'" v-model="formData" />
        <NewSensorForm v-else v-model="formData" />
        <FormButton @click="submitForm"></FormButton>
    </div>
  </IonContent>
</IonPage>
</template>

<style scoped>
.container {
  height: 100%;
  width: 100%;
  padding: 10%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-content: center;
}
</style>
