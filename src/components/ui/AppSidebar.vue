<template>
  <v-navigation-drawer
    v-model="drawer"
    :rail="!mobile && rail"
    :expand-on-hover="!mobile && rail"
    :permanent="!mobile"
    color="sidebar"
    class="app-sidebar"
    :width="mobile ? 280 : 260"
  >
    <!-- ══ LOGO / MARCA ══ -->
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

    <!-- ══ NAVEGACIÓN ══ -->
    <v-list nav density="compact" class="px-2 mt-2 sidebar-list">
      <template v-for="(item, index) in visibleNavItems" :key="item.to">
        <v-list-item
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          rounded="lg"
          active-class="nav-item--active"
          :class="['nav-item', 'mb-1', { 'item-animate': mobile && drawer }]"
          :style="{ '--delay': index }"
        >
          <template v-if="item.badge && item.badge > 0" #append>
            <v-badge
              v-if="!rail"
              :content="item.badge"
              color="error"
              inline
            />
          </template>
        </v-list-item>
      </template>
    </v-list>

    <!-- ══ FOOTER — Cerrar sesión ══ -->
    <template #append>
      <v-divider class="mx-3" opacity="0.08" />
      <div class="px-2 py-3">
        <v-list-item
          prepend-icon="mdi-logout"
          title="Cerrar Sesión"
          rounded="lg"
          :class="['nav-item', 'logout-item', { 'item-animate': mobile && drawer }]"
          :style="{ '--delay': visibleNavItems.length }"
          @click="handleLogout"
        />
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'
import { useAuthStore } from '@/stores/authStore'
import { usePedidosStore } from '@/stores/pedidosStore'
import type { NavItem } from '@/core/types'

// Props
const props = defineProps<{ rail: boolean; modelValue?: boolean }>()
const emit = defineEmits<{
  (e: 'update:rail', value: boolean): void
  (e: 'update:modelValue', value: boolean): void
}>()

const { mobile } = useDisplay()

// Estado interno para el drawer en móvil
const drawer = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val ?? false),
})

const rail = computed({
  get: () => props.rail,
  set: (val) => emit('update:rail', val),
})

const router = useRouter()
const authStore = useAuthStore()
const pedidosStore = usePedidosStore()

// Cerrar drawer al cambiar de ruta en móvil
watch(() => router.currentRoute.value.path, () => {
  if (mobile.value) drawer.value = false
})

// ══ Definición de navegación ══
const allNavItems: NavItem[] = [
  { title: 'Dashboard',  icon: 'mdi-view-dashboard-outline', to: '/dashboard', module: 'dashboard' },
  { title: 'Empresa',    icon: 'mdi-office-building-outline', to: '/empresa',   module: 'empresa' },
  { title: 'Usuarios',   icon: 'mdi-account-group-outline',  to: '/usuarios',  module: 'usuarios' },
  { title: 'Platos',     icon: 'mdi-food-outline',           to: '/platos',    module: 'platos' },
  { title: 'Pedidos',    icon: 'mdi-clipboard-list-outline', to: '/pedidos',   module: 'pedidos',
    badge: pedidosStore.pendingCount },
]

// Filtrar por permisos del rol
const visibleNavItems = computed<NavItem[]>(() =>
  allNavItems.filter((item) => authStore.hasPermission(item.module))
)

async function handleLogout(): Promise<void> {
  await authStore.logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
.app-sidebar {
  border-right: 1px solid rgba(255, 255, 255, 0.05) !important;
  
  /* ════════════════════════════════════════
     DESLIZAMIENTO FLUIDO (Side-in / Side-out)
     ════════════════════════════════════════ */
  transition-property: transform, visibility, width !important;
  transition-duration: 0.4s !important;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  height: 76px;
  padding: 0 16px;
  overflow: hidden;
  /* Transición interna del padding al colapsar */
  transition: padding 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.sidebar-brand--rail {
  padding: 0 8px; /* (56px rail - 40px icon) / 2 = 8px padding para centrar perfecto */
}

.brand-icon {
  width: 40px;
  height: 40px;
  background: rgba(108, 99, 255, 0.15);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid rgba(108, 99, 255, 0.2);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
  margin-left: 12px; /* Reemplazamos el gap por margin para evitar espacios fantasma en rail */
  white-space: nowrap;
  width: 160px; /* Ancho fijo para evitar que el texto colapse raro */
}

.brand-name {
  font-size: 15px;
  font-weight: 700;
  color: rgb(var(--v-theme-on-surface));
  font-family: 'Inter', sans-serif;
}

.brand-role {
  font-size: 11px;
  font-weight: 500;
  color: rgb(var(--v-theme-primary));
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.nav-item {
  font-family: 'Inter', sans-serif;
  font-size: 13.5px !important;
  font-weight: 500;
  color: rgba(var(--v-theme-on-surface), 0.65);
  transition: 
    background-color 0.2s ease,
    color 0.2s ease;
}

/* Solo se aplica en móvil cuando el drawer se abre */
.item-animate {
  opacity: 0; /* Aseguramos invisibilidad antes del delay */
  animation: slideInStagger 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: calc(var(--delay) * 0.05s + 0.1s);
  animation-fill-mode: both; /* Mantiene el 0% antes de empezar */
}

@keyframes slideInStagger {
  0% {
    opacity: 0;
    transform: translateX(-18px);
    filter: blur(2px); /* Toque extra de premium: légero desenfoque al entrar */
  }
  100% {
    opacity: 1;
    transform: translateX(0);
    filter: blur(0);
  }
}

:deep(.nav-item:hover) {
  color: rgb(var(--v-theme-on-surface));
  background: rgba(var(--v-theme-primary), 0.08) !important;
}

:deep(.nav-item--active) {
  background: rgba(var(--v-theme-primary), 0.15) !important;
  color: rgb(var(--v-theme-primary)) !important;
  font-weight: 600 !important;
}

:deep(.nav-item--active .v-icon) {
  color: rgb(var(--v-theme-primary)) !important;
}

.logout-item {
  color: rgba(var(--v-theme-error), 0.75) !important;
}

.logout-item:hover {
  background: rgba(var(--v-theme-error), 0.1) !important;
  color: rgb(var(--v-theme-error)) !important;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
