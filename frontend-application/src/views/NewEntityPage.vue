<script lang="ts">
import { defineComponent } from 'vue'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonText, IonProgressBar } from '@ionic/vue'
import sensorIcon from '@/assets/sensor-icon.svg';
import farmIcon from '@/assets/farm-icon.svg'

// The two possible forms this page can render
import NewFarmForm from '@/components/NewFarmForm.vue';
import NewSensorForm from '@/components/NewSensorForm.vue';

import FormButton from '@/components/FormButton.vue';
import { Entity } from '@/services/entity_interface';
import { useRouter } from 'vue-router';
import { toastController } from "@ionic/vue";
import { FarmData } from '@/services/farm';
import { SensorData } from '@/services/sensor';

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
    FormButton,
    IonIcon,
    IonText,
    IonProgressBar
  },

  // Props allow the page to know *which type* of form to show
  props: {
    type: {
      type: String,
      required: true,

      // Validator ensures that only valid entity types are passed
      validator: (v: string) => ['farm', 'sensor'].includes(v)
    }
  },
  data() {
    return {
        // This will hold the actual data object for the form
        // It must implement the Entity interface (i.e., have createEntity())
        formData: {} as Entity,
        isValid: false,
        // Icons
        farmIcon: farmIcon,
        sensorIcon: sensorIcon
    }
  },
  computed: {
    // Dynamically choose the page title based on the `type` prop
    title(): string {
      return this.type === 'farm' ? 'Nuova fattoria' : 'Nuovo sensore'
    }
  },
  setup(props) {
    const router = useRouter();

    async function doRedirect() {
      await router.replace({ path: '/home' });
    }

    return { doRedirect }
  },
  methods: {
    async submitForm() {
      let result = await this.formData.createEntity();
      if(result){
        this.doRedirect()
      }
    }
  }
})
</script>

<template>
<IonPage>
  <IonContent class="ion-padding">
    <div class="container">
        <h2 style="text-align: center;">
            {{ title }} 
            <IonIcon slot="icon-only" :src="type === 'farm'? farmIcon: sensorIcon"/>
        </h2>
        <!-- Conditionally render the appropriate form -->
        <NewFarmForm v-if="type === 'farm'" @update:modelValue="formData = $event" @validity-changed="isValid = $event" />
        <NewSensorForm v-else @update:modelValue="formData = $event" @validity-changed="isValid = $event" />
        <FormButton @click="submitForm" color="success" :disabled="!isValid"></FormButton>
        <IonText v-if="type === 'sensor'">
            * Per creare un sensore è necessario avere una fattoria a cui connetterlo!
        </IonText>
    </div>
  </IonContent>
</IonPage>
</template>

<style scoped>
.button-container {
  margin: 2em 1em;
  display: flex;
  justify-content: center;
}

.container {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-content: center;
  gap: 1em;
}
</style>
