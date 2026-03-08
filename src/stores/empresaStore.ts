import { defineStore } from 'pinia'
import { ref } from 'vue'
import { empresaService, dashboardService } from '@/core/services'
import type { Empresa, EmpresaPayload, DashboardStats, Pedido, StoreResult } from '@/core/types'

export const useEmpresaStore = defineStore('empresa', () => {
  const empresa = ref<Empresa | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  async function fetchEmpresa(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const { data } = await empresaService.get()
      empresa.value = data
    } catch (err: unknown) {
      error.value =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al cargar empresa'
    } finally {
      loading.value = false
    }
  }

  async function updateEmpresa(payload: EmpresaPayload): Promise<StoreResult> {
    loading.value = true
    error.value = null
    try {
      const { data } = await empresaService.patch(payload)
      empresa.value = data
      return { success: true }
    } catch (err: unknown) {
      const errData = (err as { response?: { data?: unknown } })?.response?.data
      error.value = 'Error al actualizar empresa'
      return { success: false, error: errData }
    } finally {
      loading.value = false
    }
  }

  function clearError(): void { error.value = null }

  return { empresa, loading, error, fetchEmpresa, updateEmpresa, clearError }
})

export const useDashboardStore = defineStore('dashboard', () => {
  const stats = ref<DashboardStats | null>(null)
  const recentOrders = ref<Pedido[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  async function fetchStats(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const [statsRes, ordersRes] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getRecentOrders(),
      ])
      stats.value = statsRes.data
      recentOrders.value = ordersRes.data
    } catch {
      error.value = 'Error al cargar estadísticas'
      // Datos mock para demo sin backend
      stats.value = {
        totalPedidos: 248,
        pedidosHoy: 34,
        ingresosMes: 12850,
        totalUsuarios: 18,
        totalPlatos: 42,
        pedidosPendientes: 7,
      }
    } finally {
      loading.value = false
    }
  }

  return { stats, recentOrders, loading, error, fetchStats }
})
