<script lang="ts">
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router';
import { logout } from '@/services/auth'
import { IonAvatar, IonButton, IonIcon, IonItem, IonLabel, IonList, IonText } from '@ionic/vue';
import { logOutOutline } from 'ionicons/icons';
import { UserInfo } from '@/services/user';
import { getUserInfo } from '@/services/user';
import FormButton from '@/components/FormButton.vue';

export default defineComponent({
    name: 'UserProfile',
    components: {
        IonAvatar,
        IonList,
        IonItem,
        IonLabel,
        IonText,
        IonButton,
        IonIcon,
        FormButton
    },
    data () {
        return {
            userInfo: {} as UserInfo,
            logOutOutline: logOutOutline
        }
    },
    setup() {

        const router = useRouter();

        async function doLogout(){
            await logout();
            await router.replace({ path: '/login', replace: true });
            window.location.reload();
        }

        return { doLogout }
    },
    async mounted () {
       this.userInfo = await getUserInfo();
    }
})
</script>

<template>
    <ion-page>
        <div id="avatar-container-wrapper">
                <div class="avatar-half"></div>
                <div class="avatar-half"></div>
                <div id="avatar-container">
                    <IonAvatar>
                        <img alt="Silhouette of a person's head" src="../../public/avatar.svg" />
                    </IonAvatar>
                </div>
            </div>
        <ion-content :fullscreen="true">
            <IonList>
                <IonItem>
                    <IonLabel>
                        <div class="profile-label">
                            <strong>Username</strong>
                            <IonText>{{ userInfo.username }}</IonText>
                        </div>
                    </IonLabel>
                </IonItem>
                <IonItem>
                    <IonLabel>
                        <div class="profile-label">
                            <strong>Email</strong>
                            <IonText>{{ userInfo.email || 'Nessuna email collegata all\'account'}}</IonText>
                        </div>
                    </IonLabel>
                </IonItem>
                <IonItem>
                    <IonLabel>
                        <div class="profile-label">
                            <strong>Nome</strong>
                            <IonText>{{ userInfo.firstName || 'Nessun nome impostato' }}</IonText>
                        </div>
                    </IonLabel>
                </IonItem>
                <IonItem>
                    <IonLabel>
                        <div class="profile-label">
                            <strong>Cognome</strong>
                            <IonText>{{ userInfo.lastName || 'Nessun cognome impostato'}}</IonText>
                        </div>
                    </IonLabel>
                </IonItem>
            </IonList>
            <div class="logout-container">
                <FormButton color="danger" @click="doLogout" label="Logout" :icon="logOutOutline"></FormButton>
                <!-- <IonButton expand="block" color="danger" @click="doLogout">
                    <IonIcon aria-hidden="true" :icon="logOutOutline" slot="start"></IonIcon>
                    Logout
                </IonButton> -->
            </div>
        </ion-content>
  </ion-page>
    
</template>

<style scoped>
.logout-container {
  margin: 2em 1em;
  display: flex;
  justify-content: center;
}

:deep(.profile-label) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

#avatar-container-wrapper {
    position: relative;
    width: 100%;
    height: 30%;
}

.avatar-half {
    width: 100%;
    height: 50%;
}

:deep(.avatar-half:first-of-type) {
    background: var(--ion-color-light);
}

:deep(.avatar-half:last-of-type) {
    background: var(--ion-color-dark);
}

#avatar-container {
    position: absolute; /* change from relative */
    top: 50%; /* halfway down the wrapper */
    left: 50%; /* halfway across */
    transform: translate(-50%, -50%); /* perfectly center it */
    z-index: 10; /* ensure it’s above the halves */
    width: 100%;
    background: transparent;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}
</style>