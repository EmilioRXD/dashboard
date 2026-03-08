<template>
  <v-app-bar color="topbar" elevation="0" class="app-topbar" border="b">
    <!-- Botón colapsar sidebar -->
    <v-btn
      :icon="true"
      variant="text"
      class="ml-1"
      @click="emit('toggleSidebar')"
    >
      <v-icon>mdi-menu</v-icon>
    </v-btn>

    <!-- Breadcrumbs -->
    <v-breadcrumbs :items="breadcrumbs" density="compact" class="px-2 breadcrumbs-nav">
      <template #divider>
        <v-icon size="14" color="medium-emphasis">mdi-chevron-right</v-icon>
      </template>
      <template #item="{ item }">
        <v-breadcrumbs-item
          :title="item.title"
          :disabled="item.disabled"
          class="breadcrumb-item"
        />
      </template>
    </v-breadcrumbs>

    <v-spacer />

    <!-- Notificaciones -->
    <v-btn :icon="true" variant="text" class="mr-1" id="topbar-notifications">
      <v-badge color="error" content="3" floating>
        <v-icon>mdi-bell-outline</v-icon>
      </v-badge>
    </v-btn>

    <!-- Tema -->
    <v-btn :icon="true" variant="text" class="mr-1" id="topbar-theme-toggle" @click="toggleTheme">
      <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
    </v-btn>

    <!-- Avatar + Menú de usuario -->
    <v-menu id="topbar-user-menu" min-width="220" rounded="xl" offset="8">
      <template #activator="{ props }">
        <v-btn variant="text" v-bind="props" class="mx-2 user-menu-btn" rounded="xl">
          <v-avatar
            v-if="authStore.userAvatar"
            :image="authStore.userAvatar"
            size="34"
          />
          <v-avatar v-else color="primary" size="34" class="initials-avatar">
            <span class="text-caption font-weight-bold">{{ authStore.userInitials }}</span>
          </v-avatar>
          <div class="user-info ml-2 d-none d-sm-flex flex-column align-start">
            <span class="user-name">{{ authStore.userName }}</span>
            <span class="user-role">{{ authStore.userRole }}</span>
          </div>
          <v-icon size="16" class="ml-1">mdi-chevron-down</v-icon>
        </v-btn>
      </template>

      <v-card class="user-dropdown">
        <v-card-text class="pb-0">
          <div class="d-flex align-center gap-3 mb-3">
            <v-avatar color="primary" size="48">
              <span class="text-subtitle-1 font-weight-bold">{{ authStore.userInitials }}</span>
            </v-avatar>
            <div>
              <div class="font-weight-semibold">{{ authStore.userName }}</div>
              <v-chip size="x-small" color="primary" variant="tonal">
                {{ authStore.userRole }}
              </v-chip>
            </div>
          </div>
        </v-card-text>

        <v-divider />

        <v-list density="compact" nav>
          <v-list-item prepend-icon="mdi-account-outline" title="Mi Perfil" rounded="lg" />
          <v-list-item prepend-icon="mdi-cog-outline" title="Preferencias" rounded="lg" />
        </v-list>

        <v-divider />

        <v-list density="compact" nav>
          <v-list-item
            prepend-icon="mdi-logout"
            title="Cerrar Sesión"
            rounded="lg"
            class="logout-item"
            @click="handleLogout"
          />
        </v-list>
      </v-card>
    </v-menu>
  </v-app-bar>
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

function toggleTheme(): void {
  const newTheme = isDark.value ? 'lightTheme' : 'darkTheme'
  theme.global.name.value = newTheme
  localStorage.setItem('user_theme', newTheme)
}

onMounted(() => {
  const savedTheme = localStorage.getItem('user_theme')
  if (savedTheme) {
    theme.global.name.value = savedTheme
  }
})

const breadcrumbs = computed(() => {
  const crumbs = [{ title: 'Inicio', disabled: false }]
  const meta = route.meta
  if (meta?.title) {
    crumbs.push({ title: meta.title as string, disabled: true })
  }
  return crumbs
})

async function handleLogout(): Promise<void> {
  await authStore.logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
.app-topbar {
  border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
}

.breadcrumbs-nav {
  padding-left: 4px !important;
}

:deep(.breadcrumb-item) {
  font-size: 13px !important;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
}

.user-menu-btn {
  height: 44px !important;
  padding: 0 8px !important;
}

.user-name {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
  font-family: 'Inter', sans-serif;
}

.user-role {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgb(var(--v-theme-primary));
  font-weight: 600;
}

.user-dropdown {
  min-width: 220px;
}

.logout-item {
  color: rgb(var(--v-theme-error)) !important;
}

:deep(.logout-item:hover) {
  background: rgba(var(--v-theme-error), 0.1) !important;
}
</style>
