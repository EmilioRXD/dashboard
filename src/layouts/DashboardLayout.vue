<template>
  <v-layout class="dashboard-layout">
    <!-- ══════════════ SIDEBAR (Drawer) ══════════════ -->
    <v-navigation-drawer
      v-model="drawer"
      :rail="!mobile && isRail"
      :expand-on-hover="!mobile && isRail"
      :permanent="!mobile"
      color="sidebar"
      class="app-sidebar"
      :width="mobile ? 280 : 260"
    >
      <AppSidebarContent 
        :rail="!mobile && isRail" 
        :drawer-open="drawer" 
      />
    </v-navigation-drawer>

    <!-- ══════════════ TOPBAR (Header) ══════════════ -->
    <v-app-bar color="topbar" elevation="0" class="app-topbar" border="b">
      <AppTopbarContent 
        @toggle-sidebar="onToggleSidebar" 
      />
    </v-app-bar>

    <!-- ══════════════ CONTENIDO PRINCIPAL ══════════════ -->
    <v-main class="dashboard-main">
      <div class="page-content">
        <router-view v-slot="{ Component, route }">
          <transition name="page-fade" mode="out-in">
            <component :is="Component" :key="route.path" />
          </transition>
        </router-view>
      </div>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { useRouter } from 'vue-router'
import AppSidebarContent from '@/components/ui/AppSidebarContent.vue'
import AppTopbarContent from '@/components/ui/AppTopbarContent.vue'

const router = useRouter()
const { mobile } = useDisplay()

// Estado Centralizado
const isRail = ref<boolean>(false)
const drawer = ref<boolean>(true)

// Inicialización responsive
onMounted(() => {
  if (mobile.value) drawer.value = false
})

// Acciones
function onToggleSidebar() {
  if (mobile.value) {
    drawer.value = !drawer.value
  } else {
    isRail.value = !isRail.value
  }
}

// Cerrar en móvil al navegar
watch(() => router.currentRoute.value.path, () => {
  if (mobile.value) drawer.value = false
})
</script>

<style scoped>
.dashboard-layout {
  height: 100vh;
  overflow: hidden;
  background: rgb(var(--v-theme-background));
}

.app-sidebar {
  border-right: 1px solid rgba(255, 255, 255, 0.05) !important;
}

.app-topbar {
  border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
  background: rgb(var(--v-theme-topbar)) !important;
  backdrop-filter: blur(12px);
}

.dashboard-main {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  background: rgb(var(--v-theme-background));
}

.page-content {
  flex: 1;
  padding: 24px;
  max-width: 1600px;
  width: 100%;
  margin: 0 auto;
}

@media (max-width: 600px) {
  .page-content { padding: 16px; }
}

/* ══ TRANSICIÓN DE PÁGINAS (PREMIUM FADE) ══ */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(12px); /* Deslizamiento vertical ligero al entrar */
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-12px); /* Deslizamiento vertical ligero al salir */
}

/* Scrollbar */
.dashboard-main::-webkit-scrollbar { width: 6px; }
.dashboard-main::-webkit-scrollbar-thumb { background: rgba(var(--v-theme-primary), 0.1); border-radius: 10px; }
.dashboard-main::-webkit-scrollbar-thumb:hover { background: rgba(var(--v-theme-primary), 0.2); }
</style>
