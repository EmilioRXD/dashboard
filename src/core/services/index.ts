import type { AxiosResponse } from 'axios'
import apiClient from '@/core/api/client'
import type {
  LoginCredentials,
  AuthResponse,
  Usuario,
  UsuarioPayload,
  Empresa,
  EmpresaPayload,
  Plato,
  PlatoPayload,
  Pedido,
  PedidoPayload,
  PaginatedResponse,
  PaginationParams,
  DashboardStats,
  OrderStatus,
} from '@/core/types'

// =============================================
// AUTH SERVICE
// =============================================
export const authService = {
  login: (credentials: LoginCredentials): Promise<AxiosResponse<AuthResponse>> =>
    apiClient.post('/auth/login/', credentials),
  logout: (): Promise<AxiosResponse<void>> => apiClient.post('/auth/logout/'),
  refresh: (refreshToken: string): Promise<AxiosResponse<{ access: string }>> =>
    apiClient.post('/auth/refresh/', { refresh: refreshToken }),
  me: (): Promise<AxiosResponse<Usuario>> => apiClient.get('/auth/me/'),
}

// =============================================
// USUARIOS SERVICE
// =============================================
export const usuariosService = {
  getAll: (params?: PaginationParams): Promise<AxiosResponse<PaginatedResponse<Usuario>>> =>
    apiClient.get('/usuarios/', { params }),
  getById: (id: number): Promise<AxiosResponse<Usuario>> => apiClient.get(`/usuarios/${id}/`),
  create: (data: UsuarioPayload): Promise<AxiosResponse<Usuario>> =>
    apiClient.post('/usuarios/', data),
  update: (id: number, data: UsuarioPayload): Promise<AxiosResponse<Usuario>> =>
    apiClient.put(`/usuarios/${id}/`, data),
  patch: (id: number, data: Partial<UsuarioPayload>): Promise<AxiosResponse<Usuario>> =>
    apiClient.patch(`/usuarios/${id}/`, data),
  delete: (id: number): Promise<AxiosResponse<void>> => apiClient.delete(`/usuarios/${id}/`),
}

// =============================================
// EMPRESA SERVICE
// =============================================
export const empresaService = {
  get: (): Promise<AxiosResponse<Empresa>> => apiClient.get('/empresa/'),
  update: (data: EmpresaPayload): Promise<AxiosResponse<Empresa>> =>
    apiClient.put('/empresa/', data),
  patch: (data: EmpresaPayload): Promise<AxiosResponse<Empresa>> =>
    apiClient.patch('/empresa/', data),
}

// =============================================
// PLATOS SERVICE
// =============================================
export const platosService = {
  getAll: (params?: PaginationParams): Promise<AxiosResponse<PaginatedResponse<Plato>>> =>
    apiClient.get('/platos/', { params }),
  getById: (id: number): Promise<AxiosResponse<Plato>> => apiClient.get(`/platos/${id}/`),
  create: (data: PlatoPayload): Promise<AxiosResponse<Plato>> => apiClient.post('/platos/', data),
  update: (id: number, data: PlatoPayload): Promise<AxiosResponse<Plato>> =>
    apiClient.put(`/platos/${id}/`, data),
  delete: (id: number): Promise<AxiosResponse<void>> => apiClient.delete(`/platos/${id}/`),
}

// =============================================
// PEDIDOS SERVICE
// =============================================
export const pedidosService = {
  getAll: (params?: PaginationParams): Promise<AxiosResponse<PaginatedResponse<Pedido>>> =>
    apiClient.get('/pedidos/', { params }),
  getById: (id: number): Promise<AxiosResponse<Pedido>> => apiClient.get(`/pedidos/${id}/`),
  create: (data: PedidoPayload): Promise<AxiosResponse<Pedido>> =>
    apiClient.post('/pedidos/', data),
  update: (id: number, data: PedidoPayload): Promise<AxiosResponse<Pedido>> =>
    apiClient.put(`/pedidos/${id}/`, data),
  patch: (id: number, data: Partial<PedidoPayload>): Promise<AxiosResponse<Pedido>> =>
    apiClient.patch(`/pedidos/${id}/`, data),
  delete: (id: number): Promise<AxiosResponse<void>> => apiClient.delete(`/pedidos/${id}/`),
  updateStatus: (id: number, status: OrderStatus): Promise<AxiosResponse<Pedido>> =>
    apiClient.patch(`/pedidos/${id}/`, { estado: status }),
}

// =============================================
// DASHBOARD SERVICE
// =============================================
export const dashboardService = {
  getStats: (): Promise<AxiosResponse<DashboardStats>> => apiClient.get('/dashboard/stats/'),
  getRecentOrders: (): Promise<AxiosResponse<Pedido[]>> =>
    apiClient.get('/dashboard/recent-orders/'),
}
