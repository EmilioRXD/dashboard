<template>
  <div class="d-flex align-center w-100 px-1">
    <!-- Botón abrir/cerrar -->
    <v-btn :icon="true" variant="text" class="ml-1" @click="emit('toggleSidebar')">
      <v-icon>mdi-menu</v-icon>
    </v-btn>

    <!-- Breadcrumbs -->
    <v-breadcrumbs :items="breadcrumbs" density="compact" class="px-2 breadcrumbs-nav d-none d-sm-flex">
      <template #divider>
        <v-icon size="14" color="medium-emphasis">mdi-chevron-right</v-icon>
      </template>
    </v-breadcrumbs>

    <v-spacer />

    <!-- Notificaciones -->
    <v-btn :icon="true" variant="text" class="mr-1" id="topbar-notifications">
      <v-badge color="error" content="3" floating>
        <v-icon size="22">mdi-bell-outline</v-icon>
      </v-badge>
    </v-btn>

    <!-- Cambio de Tema -->
    <v-btn :icon="true" variant="text" class="mr-1" id="topbar-theme-toggle" @click="toggleTheme">
      <v-icon size="22">{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
    </v-btn>

    <!-- Usuario -->
    <v-menu min-width="220" rounded="xl" offset="8">
      <template #activator="{ props }">
        <v-btn variant="text" v-bind="props" class="mx-2 user-menu-btn" rounded="xl">
          <v-avatar color="primary" size="34" variant="tonal">
            <span class="text-caption font-weight-bold">{{ authStore.userInitials }}</span>
          </v-avatar>
          <div class="user-info ml-2 d-none d-md-flex flex-column align-start text-left">
            <span class="user-name">{{ authStore.userName }}</span>
            <span class="user-role">{{ authStore.userRole }}</span>
          </div>
          <v-icon size="16" class="ml-1">mdi-chevron-down</v-icon>
        </v-btn>
      </template>

      <v-card class="user-dropdown">
        <v-card-text class="pa-4">
          <div class="d-flex align-center gap-3">
            <v-avatar color="primary" size="48">
              <span class="text-subtitle-1 font-weight-bold">{{ authStore.userInitials }}</span>
            </v-avatar>
            <div>
              <div class="font-weight-semibold">{{ authStore.userName }}</div>
              <v-chip size="x-small" color="primary" variant="tonal">{{ authStore.userRole }}</v-chip>
            </div>
          </div>
        </v-card-text>
        <v-divider />
        <v-list density="compact" nav class="pa-2">
          <v-list-item prepend-icon="mdi-account-outline" title="Mi Perfil" rounded="lg" />
          <v-list-item 
            prepend-icon="mdi-logout" 
            title="Cerrar Sesión" 
            rounded="lg" 
            class="logout-item" 
            @click="handleLogOut" 
          />
        </v-list>
      </v-card>
    </v-menu>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTheme } from 'vuetify'
import { useAuthStore } from '@/stores/authStore'

const emit = defineEmits<{ (e: 'toggleSidebar'): void }>()

const route = useRoute()
const router = useRouter()
const theme = useTheme()
const authStore = useAuthStore()

const isDark = computed(() => theme.global.current.value.dark)

function toggleTheme() {
  const newTheme = isDark.value ? 'lightTheme' : 'darkTheme'
  
  // ══ VIEW TRANSITIONS API (PREMIUM) ══
  if (!document.startViewTransition) {
    theme.global.name.value = newTheme
    localStorage.setItem('user_theme', newTheme)
    return
  }

  // Activar la anulación de transiciones locales durante el fundido maestro
  document.documentElement.classList.add('theme-switching')

  const transition = document.startViewTransition(() => {
    theme.global.name.value = newTheme
    localStorage.setItem('user_theme', newTheme)
  })

  // Quitar la clase una vez se ha tomado la "malla" del nuevo tema
  transition.finished.finally(() => {
    document.documentElement.classList.remove('theme-switching')
  })
}

onMounted(() => {
  const saved = localStorage.getItem('user_theme')
  if (saved) theme.global.name.value = saved
})

const breadcrumbs = computed(() => {
  const crumbs = [{ title: 'Inicio', disabled: false }]
  if (route.meta?.title) crumbs.push({ title: route.meta.title as string, disabled: true })
  return crumbs
})

async function handleLogOut() {
  await authStore.logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
.user-menu-btn { height: 44px !important; padding: 0 8px !important; }
.user-name { font-size: 13px; font-weight: 600; line-height: 1.2; font-family: 'Inter', sans-serif; }
.user-role { font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: rgb(var(--v-theme-primary)); font-weight: 600; }
.logout-item { color: rgb(var(--v-theme-error)) !important; }
.breadcrumbs-nav { padding-left: 4px !important; }
</style>
