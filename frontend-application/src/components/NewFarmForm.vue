<script lang="ts">
import { defineComponent } from 'vue'
import { IonButton, IonIcon, IonInput, IonItem, IonList } from '@ionic/vue'
import { saveOutline } from 'ionicons/icons'
import FormButton from './FormButton.vue';
import { FarmData } from '@/services/farm';

export default defineComponent({
  name: 'NewFarmForm',
  components: {
    IonButton,
    IonIcon,
    IonInput,
    IonItem,
    IonList,
    FormButton
  },
  data() {
    return {
        // Model bound to the text input
        name: '',
        saveOutline: saveOutline
    }
  },
  methods: {
    emitValidation() {
      const valid = this.name.trim() !== ''
      this.$emit('validity-changed', valid);
    },
    validate(event: any) {
      const inputEl = event.target as HTMLIonInputElement;
      const value = (event.target.value || '').trim();

      inputEl.classList.remove('ion-valid', 'ion-invalid');

      if (value === '') {
        inputEl.classList.add('ion-invalid');
      } else {
        inputEl.classList.add('ion-valid');
      }
    },
    markTouched(event: any) {
      const inputEl = event.target as HTMLIonInputElement;
      inputEl.classList.add('ion-touched');
    }
  },
  watch: {
    // Whenever the name changes, emit a new FarmData instance up to the parent
    name() {
      this.$emit(
        'update:modelValue', 
        new FarmData({farmName: this.name}) 
      )
      this.emitValidation();
    }
  }
})
</script>

<template>
<IonInput
  label-placement="floating"
  fill="outline"
  label="Nome della fattoria"
  :clear-input="true"
  v-model="name"
  helper-text="Inserisci un nome per la fattoria"
  error-text="Il nome della fattoria non può essere vuoto"
  @ionInput="validate"
  @ionBlur="markTouched"
/>
</template>
