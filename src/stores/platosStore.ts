import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { platosService } from '@/core/services'
import type { Plato, PlatoPayload, StoreResult, PaginationParams } from '@/core/types'

export const usePlatosStore = defineStore('platos', () => {
  const items = ref<Plato[]>([])
  const item = ref<Plato | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const total = ref<number>(0)
  const page = ref<number>(1)
  const perPage = ref<number>(10)
  const search = ref<string>('')

  const hasItems = computed<boolean>(() => items.value.length > 0)

  async function fetchAll(params: PaginationParams = {}): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const { data } = await platosService.getAll({ page: page.value, per_page: perPage.value, search: search.value, ...params })
      items.value = data.results ?? (data as unknown as Plato[])
      total.value = data.count ?? items.value.length
    } catch (err: unknown) {
      error.value =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al cargar platos'
    } finally {
      loading.value = false
    }
  }

  async function create(payload: PlatoPayload): Promise<StoreResult<Plato>> {
    loading.value = true
    error.value = null
    try {
      const { data } = await platosService.create(payload)
      items.value.unshift(data)
      total.value++
      return { success: true, data }
    } catch (err: unknown) {
      const errData = (err as { response?: { data?: unknown } })?.response?.data
      error.value = 'Error al crear plato'
      return { success: false, error: errData }
    } finally {
      loading.value = false
    }
  }

  async function update(id: number, payload: PlatoPayload): Promise<StoreResult<Plato>> {
    loading.value = true
    error.value = null
    try {
      const { data } = await platosService.update(id, payload)
      const idx = items.value.findIndex((p) => p.id === id)
      if (idx !== -1) items.value[idx] = data
      return { success: true, data }
    } catch (err: unknown) {
      error.value = 'Error al actualizar plato'
      return { success: false, error: (err as { response?: { data?: unknown } })?.response?.data }
    } finally {
      loading.value = false
    }
  }

  async function remove(id: number): Promise<StoreResult> {
    loading.value = true
    error.value = null
    try {
      await platosService.delete(id)
      items.value = items.value.filter((p) => p.id !== id)
      total.value--
      return { success: true }
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al eliminar plato'
      error.value = message
      return { success: false, error: message }
    } finally {
      loading.value = false
    }
  }

  function clearError(): void { error.value = null }
  function clearItem(): void { item.value = null }

  return { items, item, loading, error, total, page, perPage, search, hasItems, fetchAll, create, update, remove, clearError, clearItem }
})
