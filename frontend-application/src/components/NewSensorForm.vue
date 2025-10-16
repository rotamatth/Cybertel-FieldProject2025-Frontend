<script lang="ts">
import { defineComponent } from 'vue'
import { IonButton, IonIcon, IonInput, IonItem, IonList, IonSelect, IonSelectOption } from '@ionic/vue'
import { saveOutline } from 'ionicons/icons'
import { getFarmList, FarmData } from '@/services/farm'
import FormButton from './FormButton.vue'

export default defineComponent({
  name: 'NewSensorForm',
  components: {
    IonButton,
    IonIcon,
    IonInput,
    IonItem,
    IonList,
    IonSelect,
    IonSelectOption,
    FormButton
  },
  data() {
    return {
      farms: [] as FarmData[],
      saveOutline: saveOutline,
      name: '',
      selectedFarm: ''
    }
  },
  async mounted() {
    this.farms = await getFarmList()
  },
  methods: {
    saveSensor() {
      console.log('Saving sensor...') // placeholder
    }
  },
  watch: {
    name() {
      this.$emit('update:modelValue', { name: this.name, farm_uuid: this.selectedFarm })
    },
    selectedFarm() {
      this.$emit('update:modelValue', { name: this.name, farm_uuid: this.selectedFarm })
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
          label="Nome del sensore"
          :clear-input="true"
          v-model="name"
        />
      </IonItem>
      <IonItem>
        <IonSelect aria-label="Farm" interface="popover" placeholder="Seleziona una fattoria" v-model="selectedFarm">
          <IonSelectOption v-for="farm in farms" :key="farm.farm_uuid" :value="farm.farm_uuid">
            {{ farm.name }}
          </IonSelectOption>
        </IonSelect>
      </IonItem>
    </IonList>
</template>
