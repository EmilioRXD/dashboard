import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { authGuard, guestGuard, roleGuard } from './guards'

// =============================================
// RUTAS — Lazy Loading por módulo
// =============================================
const routes: RouteRecordRaw[] = [
  // ──────────────── AUTH ────────────────
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/modules/auth/views/LoginView.vue'),
    beforeEnter: guestGuard,
    meta: { layout: 'auth', title: 'Iniciar Sesión' },
  },

  // ──────────────── APP (requiere auth) ────────────────
  {
    path: '/',
    component: () => import('@/layouts/DashboardLayout.vue'),
    beforeEnter: authGuard,
    children: [
      {
        path: '',
        redirect: '/dashboard',
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/modules/dashboard/views/DashboardView.vue'),
        beforeEnter: roleGuard,
        meta: { module: 'dashboard', title: 'Dashboard', icon: 'mdi-view-dashboard' },
      },
      {
        path: 'empresa',
        name: 'Empresa',
        component: () => import('@/modules/empresa/views/EmpresaView.vue'),
        beforeEnter: roleGuard,
        meta: { module: 'empresa', title: 'Empresa', icon: 'mdi-office-building' },
      },
      {
        path: 'usuarios',
        name: 'Usuarios',
        component: () => import('@/modules/usuarios/views/UsuariosView.vue'),
        beforeEnter: roleGuard,
        meta: { module: 'usuarios', title: 'Usuarios', icon: 'mdi-account-group' },
      },
      {
        path: 'platos',
        name: 'Platos',
        component: () => import('@/modules/platos/views/PlatosView.vue'),
        beforeEnter: roleGuard,
        meta: { module: 'platos', title: 'Platos', icon: 'mdi-food' },
      },
      {
        path: 'pedidos',
        name: 'Pedidos',
        component: () => import('@/modules/pedidos/views/PedidosView.vue'),
        beforeEnter: roleGuard,
        meta: { module: 'pedidos', title: 'Pedidos', icon: 'mdi-clipboard-list' },
      },
    ],
  },

  // ──────────────── ERRORES ────────────────
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/modules/auth/views/ForbiddenView.vue'),
    meta: { title: 'Acceso Denegado' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/modules/auth/views/NotFoundView.vue'),
    meta: { title: 'Página no encontrada' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (_to, _from, savedPosition) => {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

// ──────────────── Actualizar título de página ────────────────
router.afterEach((to) => {
  const appName = import.meta.env.VITE_APP_NAME || 'AdminPanel'
  const title = to.meta?.title as string | undefined
  document.title = title ? `${title} — ${appName}` : appName
})

export default router
