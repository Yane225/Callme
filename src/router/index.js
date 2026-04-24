import HomePageView from '@/views/HomePageView.vue'
import LoginView from '@/views/LoginView.vue'
import SignUpView from '@/views/SignUpView.vue'
import ForgotPassView from '@/views/ForgotPassView.vue'
import PageUserView  from '@/View/PageUserView.vue'
import { createRouter, createWebHistory } from 'vue-router'


const routes = [
  { path: '/', name: 'home', component: HomePageView },
  { path: '/login', name: 'login', component: LoginView, props: true },
  { path: '/signup', name: 'signup', component: SignUpView },
  { path: '/forgotPass', name: 'forgotPass', component: ForgotPassView, props: true },
  {path: '/Pageuser', name: 'Pageuser ', component: PageUserView, props: true }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router


