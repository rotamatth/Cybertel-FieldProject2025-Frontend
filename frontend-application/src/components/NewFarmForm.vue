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
  watch: {
    // Whenever the name changes, emit a new FarmData instance up to the parent
    name() {
      this.$emit(
        'update:modelValue', 
        new FarmData({name: this.name}) 
    )
    }
  }
})
</script>

<template>
    <IonList>
      <IonItem>
        <!-- Text input bound to 'name' -->
        <IonInput
          label-placement="floating"
          fill="outline"
          label="Nome della fattoria"
          :clear-input="true"
          v-model="name"
        />
      </IonItem>
    </IonList>
</template>
