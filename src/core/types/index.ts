// =============================================
// ROLES Y PERMISOS
// =============================================
export type Role = 'ADMIN' | 'EMPLEADO'

export type ModuleName = 'dashboard' | 'empresa' | 'usuarios' | 'platos' | 'pedidos'

// =============================================
// AUTH
// =============================================
export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthUser {
  id: number
  name: string
  email: string
  role: Role
  avatar?: string
}

export interface AuthResponse {
  access: string
  refresh: string
  user: AuthUser
}

// =============================================
// USUARIO
// =============================================
export interface Usuario {
  id: number
  name: string
  email: string
  role: Role
  phone?: string
  active: boolean
  created_at: string
  updated_at: string
}

export type UsuarioPayload = Omit<Usuario, 'id' | 'created_at' | 'updated_at'>

// =============================================
// EMPRESA
// =============================================
export interface Empresa {
  id: number
  name: string
  email: string
  phone: string
  address: string
  logo?: string
  ruc?: string
  created_at: string
}

export type EmpresaPayload = Partial<Omit<Empresa, 'id' | 'created_at'>>

// =============================================
// PLATO
// =============================================
export interface Plato {
  id: number
  name: string
  description: string
  price: number
  category: string
  image?: string
  available: boolean
  created_at: string
}

export type PlatoPayload = Omit<Plato, 'id' | 'created_at'>

// =============================================
// PEDIDO
// =============================================
export type OrderStatus = 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADO' | 'CANCELADO'

export interface PedidoItem {
  plato_id: number
  plato_name: string
  quantity: number
  unit_price: number
  subtotal: number
}

export interface Pedido {
  id: number
  numero: string
  cliente_name: string
  cliente_phone?: string
  items: PedidoItem[]
  total: number
  estado: OrderStatus
  notes?: string
  created_at: string
  updated_at: string
}

export type PedidoPayload = Omit<Pedido, 'id' | 'numero' | 'created_at' | 'updated_at'>

// =============================================
// PAGINACIÓN GENÉRICA
// =============================================
export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface PaginationParams {
  page?: number
  per_page?: number
  search?: string
  [key: string]: unknown
}

// =============================================
// RESPUESTAS GENÉRICAS DE STORE
// =============================================
export interface StoreResult<T = unknown> {
  success: boolean
  data?: T
  error?: unknown
}

// =============================================
// DASHBOARD
// =============================================
export interface DashboardStats {
  totalPedidos: number
  pedidosHoy: number
  ingresosMes: number
  totalUsuarios: number
  totalPlatos: number
  pedidosPendientes: number
}

// =============================================
// NAVEGACIÓN SIDEBAR
// =============================================
export interface NavItem {
  title: string
  icon: string
  to: string
  module: ModuleName
  badge?: number
}
