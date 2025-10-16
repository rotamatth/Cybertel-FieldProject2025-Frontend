<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { IonButton, IonIcon } from '@ionic/vue'
import { saveOutline } from 'ionicons/icons'

export default defineComponent({
  name: 'FormButton',
  components: { IonButton, IonIcon },
  props: {
    label: {
      type: String,
      default: 'Salva'
    },
    icon: {
      type: String,
      default: saveOutline
    },
    onClick: {
      type: Function as PropType<() => void>,
    //   required: true
    },
    color: {
        type: String,
        default: 'primary'
    }
  }
})
</script>

<template>
  <IonButton expand="block" :color="color" @click="onClick">
    <IonIcon aria-hidden="true" :icon="icon" slot="start" />
    {{ label }}
  </IonButton>
</template>

<style scoped>
</style>