import { createRouter, createWebHistory } from 'vue-router'
import InfoPage from '@/components/page/InfoPage'

const routes = [
  {
    path: '/',
    name: 'info',
    component: InfoPage
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
