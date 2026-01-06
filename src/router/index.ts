import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'tracking',
      component: () => import('../views/TrackingView.vue'),
    },
  ],
})

export default router
