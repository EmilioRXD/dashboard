<template>
  <div class="sidebar-container h-100 d-flex flex-column">
    <!-- ══ LOGO ══ -->
    <div class="sidebar-brand" :class="{ 'sidebar-brand--rail': rail }">
      <div class="brand-icon">
        <v-icon color="primary" size="28">mdi-chef-hat</v-icon>
      </div>
      <transition name="fade">
        <div v-if="!rail" class="brand-text">
          <span class="brand-name">AdminPanel</span>
          <span class="brand-role">{{ authStore.userRole }}</span>
        </div>
      </transition>
    </div>

    <v-divider class="mx-3 mb-2" opacity="0.08" />

    <!-- ══ LISTA ══ -->
    <v-list nav density="compact" class="px-2 mt-2 sidebar-list flex-grow-1">
      <template v-for="(item, index) in visibleNavItems" :key="item.to">
        <v-list-item
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          rounded="lg"
          active-class="nav-item--active"
          :class="['nav-item', 'mb-1', { 'item-animate': mobile && drawerOpen }]"
          :style="{ '--delay': index }"
        >
          <template v-if="item.badge && item.badge > 0" #append>
            <v-badge v-if="!rail" :content="item.badge" color="error" inline />
          </template>
        </v-list-item>
      </template>
    </v-list>

    <!-- ══ FOOTER ══ -->
    <div class="sidebar-footer">
      <v-divider class="mx-3" opacity="0.08" />
      <div class="px-2 py-3">
        <v-list-item
          prepend-icon="mdi-logout"
          title="Cerrar Sesión"
          rounded="lg"
          :class="['nav-item', 'logout-item', { 'item-animate': mobile && drawerOpen }]"
          :style="{ '--delay': visibleNavItems.length }"
          @click="handleLogout"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'
import { useAuthStore } from '@/stores/authStore'
import { usePedidosStore } from '@/stores/pedidosStore'
import type { NavItem } from '@/core/types'

defineProps<{ rail: boolean; drawerOpen: boolean }>()

const { mobile } = useDisplay()
const router = useRouter()
const authStore = useAuthStore()
const pedidosStore = usePedidosStore()

const allNavItems: NavItem[] = [
  { title: 'Dashboard',  icon: 'mdi-view-dashboard-outline', to: '/dashboard', module: 'dashboard' },
  { title: 'Empresa',    icon: 'mdi-office-building-outline', to: '/empresa',   module: 'empresa' },
  { title: 'Usuarios',   icon: 'mdi-account-group-outline',  to: '/usuarios',  module: 'usuarios' },
  { title: 'Platos',     icon: 'mdi-food-outline',           to: '/platos',    module: 'platos' },
  { title: 'Pedidos',    icon: 'mdi-clipboard-list-outline', to: '/pedidos',   module: 'pedidos',
    badge: pedidosStore.pendingCount },
]

const visibleNavItems = computed(() =>
  allNavItems.filter((item) => authStore.hasPermission(item.module))
)

async function handleLogout() {
  await authStore.logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
.sidebar-brand { 
  display: flex; 
  align-items: center; 
  height: 76px; 
  padding: 0 16px; 
  overflow: hidden; 
  /* Eliminamos la transición de color/padding local para evitar desincronía */
}
.sidebar-brand--rail { padding: 0 8px; }
.brand-icon { width: 40px; height: 40px; background: rgba(108, 99, 255, 0.15); border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; border: 1px solid rgba(108, 99, 255, 0.2); }
.brand-text { display: flex; flex-direction: column; line-height: 1.2; margin-left: 12px; white-space: nowrap; width: 160px; }
.brand-name { font-size: 15px; font-weight: 700; color: rgb(var(--v-theme-on-surface)); font-family: 'Inter', sans-serif; }
.brand-role { font-size: 11px; font-weight: 500; color: rgb(var(--v-theme-primary)); letter-spacing: 0.08em; text-transform: uppercase; }

.nav-item { 
  font-family: 'Inter', sans-serif; 
  font-size: 13.5px !important; 
  font-weight: 500; 
  color: rgba(var(--v-theme-on-surface), 0.65); 
  /* Reducimos redundancia, la global se encarga de colores */
}

.item-animate { 
  opacity: 0; 
  animation: slideInStagger 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards; 
  animation-delay: calc(var(--delay) * 0.05s + 0.1s); 
  animation-fill-mode: both; 
}

@keyframes slideInStagger { 
  0% { opacity: 0; transform: translateX(-18px); filter: blur(2px); }
  100% { opacity: 1; transform: translateX(0); filter: blur(0); }
}

:deep(.nav-item:hover) { color: rgb(var(--v-theme-on-surface)); background: rgba(var(--v-theme-primary), 0.08) !important; }
:deep(.nav-item--active) { background: rgba(var(--v-theme-primary), 0.15) !important; color: rgb(var(--v-theme-primary)) !important; font-weight: 600 !important; }
.logout-item { color: rgba(var(--v-theme-error), 0.75) !important; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.15s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
