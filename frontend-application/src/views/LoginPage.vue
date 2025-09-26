<script lang="ts">
import {defineComponent} from 'vue'
import { useAuthStore } from '@/stores/auth'
import { IonButton, IonContent, IonInput, IonInputPasswordToggle, IonItem, IonList, IonPage, IonImg, IonText } from '@ionic/vue'

export default defineComponent({
  name: "LoginPage",
  components: {
    IonPage,
    IonContent,
    IonList,
    IonItem,
    IonInput,
    IonInputPasswordToggle,
    IonButton,
    IonImg
  }
})
</script>

<template>
  <IonPage>
    <IonContent>
      <div class="example-content">
        <IonImg 
          class="logo"
          alt="cybertelgroup logo"
        >
        </IonImg>
        <form class="ion-align-self-center">
          <IonInput label="Username" label-placement="stacked" placeholder="your-username" fill="outline"></IonInput>
          <IonInput type="password"  label="Password" label-placement="stacked" placeholder="your-password" fill="outline">
              <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
          </IonInput>
          <IonButton form="true" shape="round">Login</IonButton>
        </form>
        <!-- <p>
          Non hai ancora un account? <a href="#">Richiedi una consulenza ora!</a>
        </p> -->
      </div>
    </IonContent>
  </IonPage>
</template>

<style scoped>
.logo {
  width: 80%;
  max-width: 400px;
  content: url("https://www.cybertelgroup.com/assets/images/cybertelgrouplogo-350x122.png"); /* default (light mode) */
}

@media (prefers-color-scheme: dark) {
  .logo {
    content: url("https://www.cybertelgroup.com/assets/images/cybertelgrouplogowhite-350x122.png");
  }
}

.example-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 2em;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1.5em;
  width: 80%;
  max-width: 400px;
}
</style>