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
import { SensorData } from '@/services/sensor'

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
    onFieldChange() {
      // Force update model value
      this.$emit('update:modelValue', new SensorData({
        name: this.name,
        farm_uuid: this.selectedFarm,
        sensor_serial_number: this.scannerResult
      }));

      // Revalidate
      const valid =
        this.name.trim() !== '' &&
        this.scannerResult.trim() !== '' &&
        this.selectedFarm.trim() !== '';

      this.$emit('validity-changed', valid);
    },
    async scanQrCode() {
      const result = await CapacitorBarcodeScanner.scanBarcode({
        hint: CapacitorBarcodeScannerTypeHint.ALL
      });
      this.scannerResult = result.ScanResult;
      this.onFieldChange(); 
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
      this.onFieldChange()
    },
    markTouched(event: any) {
      const inputEl = event.target as HTMLIonInputElement;
      inputEl.classList.add('ion-touched');
    },
  }
})
</script>

<template>
<IonInput
  label-placement="floating"
  label="Nome del sensore"
  :clear-input="true"
  v-model="name"
  helper-text="Inserisci il nome per il sensore"
  error-text="Devi inserire un nome per il sensore"
  @ionInput="validate"
  @ionBlur="markTouched"
/>
<IonSelect 
  :disabled="farms.length === 0" 
  aria-label="Farm" 
  interface="popover" 
  placeholder="Seleziona una fattoria" 
  v-model="selectedFarm" 
  @ionChange="validate"
  >
  <div slot="label">Assegna a una fattoria <IonText color="danger">*</IonText></div>
  <br/>
  <IonSelectOption v-for="farm in farms" :key="farm.farmUuid" :value="farm.farmUuid">
    {{ farm.farmName }}
  </IonSelectOption>
</IonSelect>
<IonInput 
  v-model="scannerResult"
  label="Numero Seriale"
  labelPlacement="stacked"
  helper-text="Inserisci o scannerizza un numero seriale"
  error-text="Il numero seriale non può essere vuoto"
  :clear-input="true"
  @ionInput="validate"
  @ionBlur="markTouched"
  >
  <IonButton aria-label="QR_Code_Scan" slot="end" @click="scanQrCode">
    <IonIcon slot="icon-only" :icon="qrCodeOutline"></IonIcon>
  </IonButton>
</IonInput>
</template>
