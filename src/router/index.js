import { createRouter, createWebHistory } from 'vue-router'
import { layoutRouter } from './modules/layout'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    layoutRouter
  ],
})

export default router
