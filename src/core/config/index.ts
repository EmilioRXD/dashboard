// =============================================
// CONFIGURACIÓN DE ENTORNO
// =============================================
export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  APP_NAME: import.meta.env.VITE_APP_NAME || 'AdminPanel',
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
  TOKEN_KEY: 'auth_token',
  REFRESH_TOKEN_KEY: 'refresh_token',
  USER_KEY: 'auth_user',
} as const

// =============================================
// SISTEMA DE PERMISOS RBAC
// =============================================
import type { Role, ModuleName } from '@/core/types'

export const ROLES = {
  ADMIN: 'ADMIN',
  EMPLEADO: 'EMPLEADO',
} as const satisfies Record<string, Role>

export const PERMISSIONS: Record<Role, ModuleName[]> = {
  ADMIN: ['dashboard', 'empresa', 'usuarios', 'platos', 'pedidos'],
  EMPLEADO: ['pedidos'],
}

// =============================================
// RUTAS NOMBRADAS
// =============================================
export const ROUTE_NAMES = {
  LOGIN: 'Login',
  DASHBOARD: 'Dashboard',
  EMPRESA: 'Empresa',
  USUARIOS: 'Usuarios',
  PLATOS: 'Platos',
  PEDIDOS: 'Pedidos',
  NOT_FOUND: 'NotFound',
  FORBIDDEN: 'Forbidden',
} as const

export type RouteName = (typeof ROUTE_NAMES)[keyof typeof ROUTE_NAMES]

// =============================================
// PAGINACIÓN
// =============================================
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PER_PAGE: 10,
  PER_PAGE_OPTIONS: [5, 10, 25, 50],
} as const

// =============================================
// ESTADOS DE PEDIDOS
// =============================================
import type { OrderStatus } from '@/core/types'

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  PENDIENTE: 'warning',
  EN_PROGRESO: 'info',
  COMPLETADO: 'success',
  CANCELADO: 'error',
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDIENTE: 'Pendiente',
  EN_PROGRESO: 'En Progreso',
  COMPLETADO: 'Completado',
  CANCELADO: 'Cancelado',
}
