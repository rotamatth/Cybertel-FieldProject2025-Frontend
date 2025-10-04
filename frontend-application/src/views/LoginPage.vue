<script lang="ts">
import { defineComponent } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { IonButton, IonContent, IonInput, IonInputPasswordToggle, IonItem, IonList, IonPage, IonImg, IonText } from '@ionic/vue'
import { login } from '@/services/auth'
import { useRouter } from 'vue-router'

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
  },
  data() {
    return {
      username: '',
      password: ''
    }
  },
  setup() {
    const router = useRouter();

    async function doLogin() {
      const result = await login();
      if (result?.access_token) {
        router.replace("/home");
      }
    }

    return { doLogin };
  },
  methods: {
    async handleLogin(){
      await login()
    }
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
        <IonButton form=true type="button" shape="round" @click="handleLogin">Login</IonButton>
      </div>
    </IonContent>
  </IonPage>
</template>

<style scoped>
.logo {
  width: 80%;
  max-width: 400px;
  content: url("https://www.cybertelgroup.com/assets/images/cybertelgrouplogo-350x122.png");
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