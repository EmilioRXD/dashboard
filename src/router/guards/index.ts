import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { PERMISSIONS } from '@/core/config'
import type { ModuleName } from '@/core/types'

// =============================================
// GUARD: Requiere autenticación
// =============================================
export function authGuard(
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext
): void {
  const authStore = useAuthStore()
  if (!authStore.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }
  next()
}

// =============================================
// GUARD: Solo usuarios NO autenticados
// =============================================
export function guestGuard(
  _to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext
): void {
  const authStore = useAuthStore()
  if (authStore.isAuthenticated) {
    next({ name: 'Dashboard' })
    return
  }
  next()
}

// =============================================
// GUARD: RBAC — Control de acceso por rol
// =============================================
export function roleGuard(
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext
): void {
  const authStore = useAuthStore()

  if (!authStore.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }

  const requiredModule = to.meta?.module as ModuleName | undefined
  if (!requiredModule) {
    next()
    return
  }

  const role = authStore.userRole
  const userPermissions = role ? (PERMISSIONS[role] ?? []) : []

  if (!userPermissions.includes(requiredModule)) {
    next({ name: 'Forbidden' })
    return
  }

  next()
}
