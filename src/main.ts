import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { vuetify } from './core/plugins/vuetify'
import '@/assets/styles/theme-transition.css' // Activar la transición de tema fluido
import { useAuthStore } from './stores/authStore'
import { injectDependencies } from './core/api/client'

async function bootstrap(): Promise<void> {
  const app = createApp(App)
  const pinia = createPinia()

  app.use(pinia)
  app.use(router)
  app.use(vuetify)

  // Inyectar dependencias al cliente Axios (evitar imports circulares)
  const authStore = useAuthStore()
  injectDependencies(authStore, router)

  // Restaurar sesión si hay token guardado
  await authStore.fetchMe()

  app.mount('#app')
}

bootstrap()
