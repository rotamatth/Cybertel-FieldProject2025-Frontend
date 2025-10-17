<script lang="ts">
import { defineComponent } from 'vue'
import { 
  IonButton, 
  IonHeader, 
  IonIcon, 
  IonInput, 
  IonItem, 
  IonList, 
  IonModal, 
  IonSelect, 
  IonSelectOption, 
  IonText,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonContent
} from '@ionic/vue'
import { saveOutline } from 'ionicons/icons'
import { getFarmList, FarmData } from '@/services/farm'
import FormButton from './FormButton.vue'
import { CapacitorBarcodeScanner, CapacitorBarcodeScannerTypeHint } from '@capacitor/barcode-scanner'
import { qrCodeOutline } from 'ionicons/icons'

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
    FormButton,
    IonText,
    IonModal,
    IonHeader,
    IonTitle,
    IonButtons,
    IonToolbar,
    IonContent
  },
  data() {
    return {
      farms: [] as FarmData[],
      saveOutline: saveOutline,
      name: '',
      selectedFarm: '',
      presentingElement: undefined as HTMLElement | undefined,
      scannerResult: '',
      qrCodeOutline: qrCodeOutline
    }
  },
  async mounted() {
    this.farms = await getFarmList();
    this.presentingElement = (this.$refs.page as any).$el;
  },
  methods: {
    saveSensor() {
      console.log('Saving sensor...')
    },
    async scanQrCode() {
      const result = await CapacitorBarcodeScanner.scanBarcode({
        hint: CapacitorBarcodeScannerTypeHint.ALL
      });
      this.scannerResult = result.ScanResult;
    },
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
<IonInput
  label-placement="floating"
  fill="outline"
  label="Nome del sensore"
  :clear-input="true"
  v-model="name"
/>
<IonSelect aria-label="Farm" interface="popover" placeholder="Seleziona una fattoria" v-model="selectedFarm">
  <div slot="label">Assegna a una fattoria <IonText color="danger">*</IonText></div>
  <br/>
  <IonSelectOption v-for="farm in farms" :key="farm.farm_uuid" :value="farm.farm_uuid">
    {{ farm.name }}
  </IonSelectOption>
</IonSelect>
<IonInput 
  :value="scannerResult"
  label="Numero Seriale"
  labelPlacement="stacked"
  placeholder="Inserisci o scannerizza un numero seriale">
  <IonButton aria-label="QR_Code_Scan" slot="end" @click="scanQrCode">
    <IonIcon slot="icon-only" :icon="qrCodeOutline"></IonIcon>
  </IonButton>
</IonInput>
</template>
