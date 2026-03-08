import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { pedidosService } from '@/core/services'
import type { Pedido, PedidoPayload, OrderStatus, StoreResult, PaginationParams } from '@/core/types'

export const usePedidosStore = defineStore('pedidos', () => {
  const items = ref<Pedido[]>([])
  const item = ref<Pedido | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const total = ref<number>(0)
  const page = ref<number>(1)
  const perPage = ref<number>(10)
  const search = ref<string>('')
  const statusFilter = ref<OrderStatus | ''>('')

  const hasItems = computed<boolean>(() => items.value.length > 0)
  const totalPages = computed<number>(() => Math.ceil(total.value / perPage.value))
  const pendingCount = computed<number>(
    () => items.value.filter((p) => p.estado === 'PENDIENTE').length
  )

  async function fetchAll(params: PaginationParams = {}): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const { data } = await pedidosService.getAll({
        page: page.value,
        per_page: perPage.value,
        search: search.value,
        ...(statusFilter.value ? { estado: statusFilter.value } : {}),
        ...params,
      })
      items.value = data.results ?? (data as unknown as Pedido[])
      total.value = data.count ?? items.value.length
    } catch (err: unknown) {
      error.value =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al cargar pedidos'
    } finally {
      loading.value = false
    }
  }

  async function create(payload: PedidoPayload): Promise<StoreResult<Pedido>> {
    loading.value = true
    error.value = null
    try {
      const { data } = await pedidosService.create(payload)
      items.value.unshift(data)
      total.value++
      return { success: true, data }
    } catch (err: unknown) {
      const errData = (err as { response?: { data?: unknown } })?.response?.data
      error.value = 'Error al crear pedido'
      return { success: false, error: errData }
    } finally {
      loading.value = false
    }
  }

  async function updateStatus(id: number, status: OrderStatus): Promise<StoreResult> {
    try {
      const { data } = await pedidosService.updateStatus(id, status)
      const idx = items.value.findIndex((p) => p.id === id)
      if (idx !== -1) items.value[idx] = data
      return { success: true }
    } catch (err: unknown) {
      error.value =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al actualizar estado'
      return { success: false }
    }
  }

  async function remove(id: number): Promise<StoreResult> {
    loading.value = true
    error.value = null
    try {
      await pedidosService.delete(id)
      items.value = items.value.filter((p) => p.id !== id)
      total.value--
      return { success: true }
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al eliminar pedido'
      error.value = message
      return { success: false, error: message }
    } finally {
      loading.value = false
    }
  }

  function clearError(): void { error.value = null }

  return {
    items, item, loading, error, total, page, perPage, search, statusFilter,
    hasItems, totalPages, pendingCount,
    fetchAll, create, updateStatus, remove, clearError,
  }
})
