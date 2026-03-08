import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { usuariosService } from '@/core/services'
import type { Usuario, UsuarioPayload, StoreResult, PaginationParams } from '@/core/types'

export const useUsuariosStore = defineStore('usuarios', () => {
  const items = ref<Usuario[]>([])
  const item = ref<Usuario | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const total = ref<number>(0)
  const page = ref<number>(1)
  const perPage = ref<number>(10)
  const search = ref<string>('')

  const hasItems = computed<boolean>(() => items.value.length > 0)
  const totalPages = computed<number>(() => Math.ceil(total.value / perPage.value))

  async function fetchAll(params: PaginationParams = {}): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const { data } = await usuariosService.getAll({
        page: page.value,
        per_page: perPage.value,
        search: search.value,
        ...params,
      })
      items.value = data.results ?? (data as unknown as Usuario[])
      total.value = data.count ?? items.value.length
    } catch (err: unknown) {
      error.value =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al cargar usuarios'
    } finally {
      loading.value = false
    }
  }

  async function fetchById(id: number): Promise<Usuario | undefined> {
    loading.value = true
    error.value = null
    try {
      const { data } = await usuariosService.getById(id)
      item.value = data
      return data
    } catch (err: unknown) {
      error.value =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al cargar usuario'
    } finally {
      loading.value = false
    }
  }

  async function create(payload: UsuarioPayload): Promise<StoreResult<Usuario>> {
    loading.value = true
    error.value = null
    try {
      const { data } = await usuariosService.create(payload)
      items.value.unshift(data)
      total.value++
      return { success: true, data }
    } catch (err: unknown) {
      const errData = (err as { response?: { data?: unknown } })?.response?.data
      error.value = typeof errData === 'string' ? errData : 'Error al crear usuario'
      return { success: false, error: errData }
    } finally {
      loading.value = false
    }
  }

  async function update(id: number, payload: UsuarioPayload): Promise<StoreResult<Usuario>> {
    loading.value = true
    error.value = null
    try {
      const { data } = await usuariosService.update(id, payload)
      const idx = items.value.findIndex((u) => u.id === id)
      if (idx !== -1) items.value[idx] = data
      return { success: true, data }
    } catch (err: unknown) {
      const errData = (err as { response?: { data?: unknown } })?.response?.data
      error.value = 'Error al actualizar usuario'
      return { success: false, error: errData }
    } finally {
      loading.value = false
    }
  }

  async function remove(id: number): Promise<StoreResult> {
    loading.value = true
    error.value = null
    try {
      await usuariosService.delete(id)
      items.value = items.value.filter((u) => u.id !== id)
      total.value--
      return { success: true }
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Error al eliminar usuario'
      error.value = message
      return { success: false, error: message }
    } finally {
      loading.value = false
    }
  }

  function clearError(): void { error.value = null }
  function clearItem(): void { item.value = null }

  return {
    items, item, loading, error, total, page, perPage, search,
    hasItems, totalPages,
    fetchAll, fetchById, create, update, remove, clearError, clearItem,
  }
})

export type UsuariosStore = ReturnType<typeof useUsuariosStore>
