import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'
import axios from 'axios'
import { ENV } from '@/core/config'
import type { RouteLocationRaw } from 'vue-router'

interface RouterLike {
  push: (location: RouteLocationRaw) => void
}

let authStoreInstance: { logout: () => Promise<void> } | null = null
let routerInstance: RouterLike | null = null

export function injectDependencies(
  authStore: { logout: () => Promise<void> },
  router: RouterLike
) {
  authStoreInstance = authStore
  routerInstance = router
}

// =============================================
// INSTANCIA BASE DE AXIOS
// =============================================
const apiClient: AxiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// =============================================
// INTERCEPTOR DE PETICIONES — Adjuntar token
// =============================================
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(ENV.TOKEN_KEY)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => Promise.reject(error)
)

// =============================================
// INTERCEPTOR DE RESPUESTAS — Refresh token
// =============================================
interface QueueItem {
  resolve: (token: string) => void
  reject: (error: unknown) => void
}

let isRefreshing = false
let failedQueue: QueueItem[] = []

const processQueue = (error: unknown, token: string | null = null): void => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error)
    else if (token) prom.resolve(token)
  })
  failedQueue = []
}

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return apiClient(originalRequest)
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      const refreshToken = localStorage.getItem(ENV.REFRESH_TOKEN_KEY)

      if (!refreshToken) {
        isRefreshing = false
        if (authStoreInstance) await authStoreInstance.logout()
        routerInstance?.push({ name: 'Login' })
        return Promise.reject(error)
      }

      try {
        const { data } = await axios.post<{ access: string }>(`${ENV.API_BASE_URL}/auth/refresh/`, {
          refresh: refreshToken,
        })
        const newToken = data.access
        localStorage.setItem(ENV.TOKEN_KEY, newToken)
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
        processQueue(null, newToken)
        return apiClient(originalRequest)
      } catch (refreshError) {
        processQueue(refreshError, null)
        if (authStoreInstance) await authStoreInstance.logout()
        routerInstance?.push({ name: 'Login' })
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    if (error.response?.status === 403) {
      routerInstance?.push({ name: 'Forbidden' })
    }

    return Promise.reject(error)
  }
)

export default apiClient
