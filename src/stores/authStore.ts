import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ENV, PERMISSIONS } from '@/core/config'
import { authService } from '@/core/services'
import type { AuthUser, LoginCredentials, ModuleName, Role } from '@/core/types'

export const useAuthStore = defineStore('auth', () => {
  // =============================================
  // STATE
  // =============================================
  const user = ref<AuthUser | null>(
    JSON.parse(localStorage.getItem(ENV.USER_KEY) ?? 'null') as AuthUser | null
  )
  const token = ref<string | null>(localStorage.getItem(ENV.TOKEN_KEY))
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  // =============================================
  // GETTERS
  // =============================================
  const isAuthenticated = computed<boolean>(() => !!token.value && !!user.value)
  const userRole = computed<Role | null>(() => user.value?.role ?? null)
  const userName = computed<string>(() => user.value?.name ?? user.value?.email ?? 'Usuario')
  const userAvatar = computed<string | null>(() => user.value?.avatar ?? null)
  const userInitials = computed<string>(() => {
    return userName.value
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  })

  const permissions = computed<ModuleName[]>(() =>
    userRole.value ? (PERMISSIONS[userRole.value] ?? []) : []
  )

  const hasPermission = computed(() => (module: ModuleName) => permissions.value.includes(module))

  // =============================================
  // ACTIONS
  // =============================================
  // ──────────────── Mock Demo Accounts ────────────────
  const DEMO_ACCOUNTS: Record<string, AuthUser & { password: string }> = {
    'admin@demo.com': {
      id: 1, name: 'Admin Demo', email: 'admin@demo.com',
      role: 'ADMIN', avatar: undefined, password: 'demo1234',
    },
    'empleado@demo.com': {
      id: 2, name: 'Empleado Demo', email: 'empleado@demo.com',
      role: 'EMPLEADO', avatar: undefined, password: 'demo1234',
    },
  }

  async function login(credentials: LoginCredentials): Promise<{ success: boolean; error?: string }> {
    loading.value = true
    error.value = null

    // ── Mock: autenticación local sin backend ──
    await new Promise((r) => setTimeout(r, 600)) // Simular latencia de red
    const demo = DEMO_ACCOUNTS[credentials.email]
    if (demo && demo.password === credentials.password) {
      const { password: _, ...demoUser } = demo
      const fakeToken = `demo-token-${demoUser.role}-${Date.now()}`
      token.value = fakeToken
      user.value = demoUser
      localStorage.setItem(ENV.TOKEN_KEY, fakeToken)
      localStorage.setItem(ENV.USER_KEY, JSON.stringify(demoUser))
      loading.value = false
      return { success: true }
    }
    // ── Si no es demo, intentar con la API real ──
    try {
      const { data } = await authService.login(credentials)
      token.value = data.access
      user.value = data.user
      localStorage.setItem(ENV.TOKEN_KEY, data.access)
      if (data.refresh) localStorage.setItem(ENV.REFRESH_TOKEN_KEY, data.refresh)
      localStorage.setItem(ENV.USER_KEY, JSON.stringify(data.user))
      return { success: true }
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ??
        'Credenciales incorrectas'
      error.value = message
      return { success: false, error: message }
    } finally {
      loading.value = false
    }
  }

  async function logout(): Promise<void> {
    try {
      await authService.logout()
    } catch {
      // Ignorar errores de logout
    } finally {
      token.value = null
      user.value = null
      error.value = null
      localStorage.removeItem(ENV.TOKEN_KEY)
      localStorage.removeItem(ENV.REFRESH_TOKEN_KEY)
      localStorage.removeItem(ENV.USER_KEY)
    }
  }

  async function fetchMe(): Promise<void> {
    if (!token.value) return
    // Tokens demo no necesitan validación en la API
    if (token.value.startsWith('demo-token-')) return
    try {
      const { data } = await authService.me()
      user.value = data
      localStorage.setItem(ENV.USER_KEY, JSON.stringify(data))
    } catch {
      await logout()
    }
  }

  function clearError(): void {
    error.value = null
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    userRole,
    userName,
    userAvatar,
    userInitials,
    permissions,
    hasPermission,
    login,
    logout,
    fetchMe,
    clearError,
  }
})

export type AuthStore = ReturnType<typeof useAuthStore>
