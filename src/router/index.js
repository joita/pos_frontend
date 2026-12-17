// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import PublicLayout from '../layouts/PublicLayout.vue'
import PrivateLayout from '../layouts/PrivateLayout.vue'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import ArticlesCreate from '../views/ArticlesCreate.vue'
import NewSale from '../views/Sales/NewSale.vue'

const routes = [
  {
    path: '/login',
    component: PublicLayout,
    children: [
      {
        path: '',
        name: 'Login',
        component: Login,
      },
    ],
  },
  {
    path: '/',
    component: PrivateLayout,
    meta: { requiresAuth: true },
    children: [
        { path: '', name: 'Dashboard', component: Dashboard },
        { path: 'articles/create', name: 'ArticlesCreate', component: ArticlesCreate },
        { path: 'sales/new', name: 'NewSale', component: NewSale },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Guard de autenticación
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else if (to.path === '/login' && token) {
    next('/')
  } else {
    next()
  }
})

export default router
