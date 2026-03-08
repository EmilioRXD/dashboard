import { defineStore } from 'pinia'
import { ref } from 'vue'

interface SnackbarState {
  show: boolean
  message: string
  color: string
  timeout: number
  icon: string
}

export const useNotificationStore = defineStore('notifications', () => {
  const snackbar = ref<SnackbarState>({
    show: false,
    message: '',
    color: 'success',
    timeout: 4000,
    icon: '',
  })

  function showSuccess(message: string): void {
    snackbar.value = { show: true, message, color: 'success', timeout: 4000, icon: 'mdi-check-circle' }
  }

  function showError(message: string): void {
    snackbar.value = { show: true, message, color: 'error', timeout: 6000, icon: 'mdi-alert-circle' }
  }

  function showWarning(message: string): void {
    snackbar.value = { show: true, message, color: 'warning', timeout: 5000, icon: 'mdi-alert' }
  }

  function showInfo(message: string): void {
    snackbar.value = { show: true, message, color: 'info', timeout: 4000, icon: 'mdi-information' }
  }

  function hide(): void {
    snackbar.value.show = false
  }

  return { snackbar, showSuccess, showError, showWarning, showInfo, hide }
})
