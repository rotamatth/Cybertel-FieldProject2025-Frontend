<script lang="ts">
import { defineComponent } from 'vue'
import { IonButton, IonIcon, IonInput, IonItem, IonList } from '@ionic/vue'
import { saveOutline } from 'ionicons/icons'
import FormButton from './FormButton.vue';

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
        name: '',
        saveOutline: saveOutline
    }
  },
  watch: {
    name() {
      this.$emit('update:modelValue', { name: this.name })
    }
  }
})
</script>

<template>
    <IonList>
      <IonItem>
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
