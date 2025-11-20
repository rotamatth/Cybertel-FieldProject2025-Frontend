import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { getValidToken } from '@/services/auth'
import initRouter from './router';
import App from './App.vue'

import { IonicVue } from '@ionic/vue';

// CSS for leaflet map
// import '@leaflet/dist/leaflet.css';
// import './theme/style.css'

/* Core CSS required for Ionic components to work properly */
import '@ionic/vue/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* @import '@ionic/vue/css/palettes/dark.always.css'; */
/* @import '@ionic/vue/css/palettes/dark.class.css'; */
import '@ionic/vue/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.scss';

export const pinia = createPinia()

const initApp = async () => {
  const app = createApp(App)

  const router = initRouter()

  router.beforeEach(async (to, from, next) => {
    const token = await getValidToken()
    if (!token && to.path !== '/login') {
      return next('/login')
    }
    return next()
  })

  app.use(IonicVue)
  app.use(pinia)
  app.use(router)
  app.mount('#app')
}

initApp()