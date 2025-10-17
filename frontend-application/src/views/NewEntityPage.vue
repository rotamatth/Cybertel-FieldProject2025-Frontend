<script lang="ts">
import { defineComponent } from 'vue'
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue'

// The two possible forms this page can render
import NewFarmForm from '@/components/NewFarmForm.vue';
import NewSensorForm from '@/components/NewSensorForm.vue';

import FormButton from '@/components/FormButton.vue';
import { Entity } from '@/services/entity_interface';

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
        formData: {} as Entity
    }
  },
  computed: {
    // Dynamically choose the page title based on the `type` prop
    title(): string {
      return this.type === 'farm' ? 'Nuova fattoria' : 'Nuovo sensore'
    }
  },
  methods: {
    async submitForm() {
      this.formData.createEntity()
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
        <!-- Conditionally render the appropriate form -->
        <NewFarmForm v-if="type === 'farm'" @update:modelValue="formData = $event"/>
        <NewSensorForm v-else @update:modelValue="formData = $event" />
        <div class="button-container">
            <FormButton @click="submitForm"></FormButton>
        </div>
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
  padding: 10%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-content: center;
}
</style>
