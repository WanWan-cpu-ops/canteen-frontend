import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes = [
  {
    path: '/',
    redirect: '/student/home'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/student',
    component: () => import('@/layouts/StudentLayout.vue'),
    meta: { requiresAuth: true, role: 'student' },
    children: [
      {
        path: 'home',
        name: 'StudentHome',
        component: () => import('@/views/student/Home.vue')
      },
      {
        path: 'dishes',
        name: 'DishList',
        component: () => import('@/views/student/DishList.vue')
      },
      {
        path: 'dishes/:id',
        name: 'DishDetail',
        component: () => import('@/views/student/DishDetail.vue')
      },
      {
        path: 'favorites',
        name: 'Favorites',
        component: () => import('@/views/student/Favorites.vue')
      },
      {
        path: 'recommendations',
        name: 'Recommendations',
        component: () => import('@/views/student/Recommendations.vue')
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/student/Profile.vue')
      }
    ]
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/admin/Dashboard.vue')
      },
      {
        path: 'dishes',
        name: 'AdminDishList',
        component: () => import('@/views/admin/DishManage.vue')
      },
      {
        path: 'reviews',
        name: 'AdminReviewManage',
        component: () => import('@/views/admin/ReviewManage.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  let user = null
  try {
    const userStr = localStorage.getItem('user')
    if (userStr && userStr !== 'undefined') {
      user = JSON.parse(userStr)
    }
  } catch (e) {
    user = null
  }
  
  if (to.meta.requiresAuth && !token) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }

  if (to.meta.role === 'admin' && user?.role !== 'admin') {
    next({ name: 'StudentHome' })
    return
  }

  if (to.meta.role === 'student' && user?.role !== 'student') {
    next({ name: 'Dashboard' })
    return
  }

  next()
})

export default router
