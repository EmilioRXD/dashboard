import { ref, watch, type Ref } from 'vue'
import { createContext } from '@vuetify/v0'
import { useTheme as useVuetifyTheme } from 'vuetify'

export type ThemeType = 'lightTheme' | 'darkTheme'

export interface AppConfigContext {
  theme: Ref<ThemeType>
  isDark: Ref<boolean>
  toggleTheme: () => void
}

const [useAppConfig, provideAppConfig] = createContext<AppConfigContext>('AppConfig')

export { useAppConfig }

export function setupAppConfig() {
  const vuetifyTheme = useVuetifyTheme()

  // Initialize from localStorage or default
  const savedTheme = localStorage.getItem('user_theme') as ThemeType
  const theme = ref<ThemeType>(savedTheme || 'lightTheme')

  const isDark = ref(theme.value === 'darkTheme')

  // Sync with Vuetify and LocalStorage
  watch(
    theme,
    (newTheme) => {
      vuetifyTheme.global.name.value = newTheme
      localStorage.setItem('user_theme', newTheme)
      isDark.value = newTheme === 'darkTheme'
    },
    { immediate: true }
  )

  function toggleTheme() {
    theme.value = theme.value === 'lightTheme' ? 'darkTheme' : 'lightTheme'
  }

  const context: AppConfigContext = {
    theme,
    isDark,
    toggleTheme,
  }

  provideAppConfig(context)

  return context
}
