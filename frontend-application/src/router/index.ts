import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import LoginPage from '../views/LoginPage.vue';
import { pinia } from '@/main';
import { useAuthStore } from '@/stores/auth';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore(pinia)
  console.log(auth.isLoggedIn)
  if (to.name !== 'Login' && !auth.isLoggedIn) {
    next({ name: 'Login' })
  } else if (to.name === 'Login' && auth.isLoggedIn) {
    next({ name: 'Home' })
  } else {
    next()
  }
})

export default router
