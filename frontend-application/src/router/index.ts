import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import LoginPage from '../views/LoginPage.vue';
import UserProfile from '@/views/UserProfile.vue';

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
  },
  {
    path: '/me',
    name: 'My Profile',
    component: UserProfile
  }
]

const initRouter = () => createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default initRouter
