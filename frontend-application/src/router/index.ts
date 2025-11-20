import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import LoginPage from '../views/LoginPage.vue';
import UserProfile from '@/views/UserProfile.vue';
import NewEntityPage from '@/views/NewEntityPage.vue';
import FarmListPage from '../views/FarmListPage.vue';
import FarmDashboard from '@/views/FarmDashboard.vue';
import NotificationListPage from '@/views/NotificationListPage.vue';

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
  },
  {
    path: '/notifications',
    name: 'Notification List Page',
    component: NotificationListPage
  },
  {
    path: '/farm_list',
    name: 'Farm list',
    component: FarmListPage
  },
  {
    path: '/new/:type',
    component: NewEntityPage,
    props: true
  },
  {
    path: '/farm_dashboard/:farm_uuid',
    name: 'FarmDashboard',
    component: FarmDashboard,
    props: true
  }
]

const initRouter = () => createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default initRouter
