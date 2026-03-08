import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// =============================================
// TEMA PERSONALIZADO — Dark & Light
// =============================================
const darkTheme = {
  dark: true,
  colors: {
    primary: '#6C63FF',
    'primary-darken-1': '#4B44CC',
    secondary: '#00D1FF',
    background: '#090a0f', // Negro profundo más sobrio
    surface: '#12141d',    // Superficie mate
    'surface-variant': '#1a1d29',
    error: '#FF5252',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
    'on-background': '#FFFFFF',
    'on-surface': '#F5F5F7',
    sidebar: '#0c0e15',
    topbar: '#12141d',
  },
}

const lightTheme = {
  dark: false,
  colors: {
    primary: '#6C63FF',
    secondary: '#00D1FF',
    background: '#f9fafb', // Gris claro suave
    surface: '#FFFFFF',
    'surface-variant': '#f3f4f6',
    error: '#DC2626',
    info: '#2563EB',
    success: '#16A34A',
    warning: '#D97706',
    'on-background': '#111827',
    'on-surface': '#1F2937',
    sidebar: '#FFFFFF',
    topbar: '#FFFFFF',
  },
}

export const vuetify = createVuetify({
    components,
    directives,
    theme: {
        defaultTheme: 'darkTheme',
        themes: { darkTheme, lightTheme },
    },
    defaults: {
        VBtn: {
            style: 'text-transform: none; letter-spacing: 0.02em; font-weight: 500;',
            rounded: 'lg',
        },
        VCard: { rounded: 'xl', elevation: 0 },
        VTextField: { variant: 'outlined', density: 'comfortable', rounded: 'lg' },
        VSelect: { variant: 'outlined', density: 'comfortable', rounded: 'lg' },
        VTextarea: { variant: 'outlined', density: 'comfortable', rounded: 'lg' },
        VDataTable: { density: 'comfortable' },
        VChip: { rounded: 'lg' },
        VAlert: { rounded: 'lg' },
    },
    icons: {
        defaultSet: 'mdi',
    },
})
