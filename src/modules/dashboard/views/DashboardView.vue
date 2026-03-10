<template>
  <div class="dashboard-view">
    <!-- Encabezado -->
    <div class="page-header mb-6 d-flex align-center justify-space-between">
      <div>
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle text-medium-emphasis">Resumen general del sistema</p>
      </div>
      <v-btn
        prepend-icon="mdi-plus"
        color="primary"
        rounded="xl"
        elevation="0"
        @click="showProjectModal = true"
      >
        Nuevo Proyecto
      </v-btn>
    </div>

    <!-- KPI Cards -->
    <v-row class="mb-6">
      <v-col
        v-for="kpi in kpiCards"
        :key="kpi.key"
        cols="12"
        sm="6"
        lg="4"
        xl="2"
      >
        <v-card rounded="xl" class="kpi-card" elevation="0">
          <v-card-text class="pa-5">
            <div class="d-flex align-center justify-space-between mb-3">
              <div class="kpi-icon-wrap" :style="{ background: kpi.bg }">
                <v-icon :color="kpi.color" size="22">{{ kpi.icon }}</v-icon>
              </div>
              <v-chip size="x-small" :color="kpi.trend > 0 ? 'success' : 'error'" variant="tonal">
                <v-icon start size="12">
                  {{ kpi.trend > 0 ? 'mdi-trending-up' : 'mdi-trending-down' }}
                </v-icon>
                {{ Math.abs(kpi.trend) }}%
              </v-chip>
            </div>
            <div class="kpi-value">
              {{ kpi.prefix }}{{ dashboardStore.loading
                ? '—'
                : kpi.formatter(getStatValue(kpi.key)) }}
            </div>
            <div class="kpi-label text-medium-emphasis">{{ kpi.label }}</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Fila inferior -->
    <v-row>
      <!-- Pedidos Recientes -->
      <v-col cols="12" lg="8">
        <v-card rounded="xl" elevation="0" class="section-card h-100">
          <v-card-title class="section-title pa-5 pb-3">
            <v-icon start color="primary">mdi-clipboard-list-outline</v-icon>
            Pedidos Recientes
          </v-card-title>
          <v-divider opacity="0.06" />
          <v-card-text class="pa-0">
            <v-skeleton-loader v-if="dashboardStore.loading" type="table-row@5" />
            <template v-else>
              <v-list lines="two" class="py-0">
                <v-list-item
                  v-for="order in mockRecentOrders"
                  :key="order.id"
                  :subtitle="`${order.items} ítems • ${order.time}`"
                  rounded="0"
                  class="recent-order-item"
                >
                  <template #title>
                    <span class="order-client">{{ order.client }}</span>
                    <span class="order-number ml-2 text-medium-emphasis">#{{ order.numero }}</span>
                  </template>
                  <template #prepend>
                    <v-avatar color="primary" variant="tonal" size="38">
                      <span class="text-caption font-weight-bold">
                        {{ order.client.slice(0, 2).toUpperCase() }}
                      </span>
                    </v-avatar>
                  </template>
                  <template #append>
                    <div class="text-right">
                      <div class="order-total">${{ order.total }}</div>
                      <v-chip :color="getStatusColor(order.status)" size="x-small" variant="tonal">
                        {{ order.status }}
                      </v-chip>
                    </div>
                  </template>
                </v-list-item>
              </v-list>
            </template>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Estado por módulos -->
      <v-col cols="12" lg="4">
        <v-card rounded="xl" elevation="0" class="section-card h-100">
          <v-card-title class="section-title pa-5 pb-3">
            <v-icon start color="primary">mdi-chart-donut</v-icon>
            Estado del Sistema
          </v-card-title>
          <v-divider opacity="0.06" />
          <v-card-text class="pa-5">
            <div
              v-for="stat in systemStats"
              :key="stat.label"
              class="system-stat mb-4"
            >
              <div class="d-flex justify-space-between mb-1">
                <span class="stat-label">{{ stat.label }}</span>
                <span class="stat-value">{{ stat.value }}</span>
              </div>
              <v-progress-linear
                :model-value="stat.percentage"
                :color="stat.color"
                rounded
                height="6"
                bg-color="surface-variant"
              />
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Modal Premium con Skill vuetify0 -->
    <GlassDialog
      v-model="showProjectModal"
      title="Configuración de Nuevo Proyecto"
      description="Define los parámetros base para la nueva sucursal o proyecto."
      max-width="600"
    >
      <div class="py-4">
        <v-row>
          <v-col cols="12">
            <label class="d-block text-caption font-weight-bold mb-1 opacity-70">NOMBRE DEL PROYECTO</label>
            <v-text-field
              placeholder="Ej. Sucursal Santa Fe"
              variant="outlined"
              density="compact"
              rounded="lg"
              hide-details
              class="custom-field"
            />
          </v-col>
          <v-col cols="6">
            <label class="d-block text-caption font-weight-bold mb-1 opacity-70">CATEGORÍA</label>
            <v-select
              :items="['Restaurante', 'Bar', 'Cafetería']"
              variant="outlined"
              density="compact"
              rounded="lg"
              hide-details
              class="custom-field"
            />
          </v-col>
          <v-col cols="6">
            <label class="d-block text-caption font-weight-bold mb-1 opacity-70">PRESUPUESTO</label>
            <v-text-field
              prefix="$"
              placeholder="0.00"
              variant="outlined"
              density="compact"
              rounded="lg"
              hide-details
              class="custom-field"
            />
          </v-col>
        </v-row>
      </div>

      <template #actions>
        <v-btn
          variant="text"
          rounded="xl"
          @click="showProjectModal = false"
        >
          Cancelar
        </v-btn>
        <v-btn
          color="primary"
          rounded="xl"
          elevation="0"
          @click="showProjectModal = false"
        >
          Crear Proyecto
        </v-btn>
      </template>
    </GlassDialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useDashboardStore } from '@/stores/empresaStore'
import { ORDER_STATUS_COLORS } from '@/core/config'
import type { OrderStatus } from '@/core/types'
import GlassDialog from '@/components/ui/GlassDialog.vue'

const dashboardStore = useDashboardStore()
const showProjectModal = ref(false)

onMounted(() => dashboardStore.fetchStats())

function getStatValue(key: string): number {
  return (dashboardStore.stats as Record<string, number> | null)?.[key] ?? 0
}

const kpiCards = [
  { key: 'totalPedidos',      label: 'Total Pedidos',    icon: 'mdi-clipboard-list',     color: 'primary',   bg: 'rgba(108,99,255,0.12)',  prefix: '',  trend: 12, formatter: (n: number) => n.toLocaleString() },
  { key: 'pedidosHoy',        label: 'Pedidos Hoy',      icon: 'mdi-calendar-today',     color: 'info',      bg: 'rgba(33,150,243,0.12)',  prefix: '',  trend: 8,  formatter: (n: number) => n.toLocaleString() },
  { key: 'ingresosMes',       label: 'Ingresos del Mes', icon: 'mdi-currency-usd',       color: 'success',   bg: 'rgba(76,175,80,0.12)',   prefix: '$', trend: 5,  formatter: (n: number) => n.toLocaleString() },
  { key: 'totalUsuarios',     label: 'Usuarios',         icon: 'mdi-account-group',      color: 'secondary', bg: 'rgba(3,218,198,0.12)',   prefix: '',  trend: 2,  formatter: (n: number) => n.toLocaleString() },
  { key: 'totalPlatos',       label: 'Platos',           icon: 'mdi-food',               color: 'warning',   bg: 'rgba(251,140,0,0.12)',   prefix: '',  trend: -1, formatter: (n: number) => n.toLocaleString() },
  { key: 'pedidosPendientes', label: 'Pendientes',       icon: 'mdi-clock-alert-outline', color: 'error',    bg: 'rgba(255,82,82,0.12)',   prefix: '',  trend: -3, formatter: (n: number) => n.toLocaleString() },
]

const mockRecentOrders = [
  { id: 1, numero: '0248', client: 'María García',   items: 3, total: '42.50', status: 'COMPLETADO',  time: 'Hace 5 min' },
  { id: 2, numero: '0247', client: 'Carlos López',   items: 1, total: '18.00', status: 'EN_PROGRESO', time: 'Hace 12 min' },
  { id: 3, numero: '0246', client: 'Ana Martínez',   items: 5, total: '67.80', status: 'PENDIENTE',   time: 'Hace 18 min' },
  { id: 4, numero: '0245', client: 'Luis Rodríguez', items: 2, total: '31.20', status: 'CANCELADO',   time: 'Hace 25 min' },
  { id: 5, numero: '0244', client: 'Sara Núñez',     items: 4, total: '55.00', status: 'COMPLETADO',  time: 'Hace 34 min' },
]

const systemStats = computed(() => [
  { label: 'Pedidos completados', value: '84%', percentage: 84, color: 'success' },
  { label: 'Capacidad utilizada',  value: '67%', percentage: 67, color: 'primary' },
  { label: 'Platos disponibles',   value: '91%', percentage: 91, color: 'info' },
  { label: 'Usuarios activos',     value: '78%', percentage: 78, color: 'secondary' },
])

function getStatusColor(status: string): string {
  return ORDER_STATUS_COLORS[status as OrderStatus] ?? 'default'
}
</script>

<style scoped>
.page-header { padding-bottom: 4px; }
.page-title {
  font-family: 'Inter', sans-serif;
  font-size: 26px;
  font-weight: 800;
  margin-bottom: 4px;
}
.page-subtitle { font-size: 14px; }

.kpi-card {
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08) !important;
  background: rgb(var(--v-theme-surface)) !important;
  transition: 
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), 
    box-shadow 0.35s ease,
    border-color 0.3s ease,
    background-color 0.3s ease !important;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  will-change: transform, box-shadow;
}

.kpi-card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 15px 35px -5px rgba(0, 0, 0, 0.2) !important;
  border-color: rgba(var(--v-theme-primary), 0.4) !important;
}

/* Efecto de brillo de fondo al hover */
.kpi-card::after {
  content: '';
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(400px circle at center, rgba(var(--v-theme-primary), 0.1), transparent 70%);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.kpi-card:hover::after {
  opacity: 1;
}

.kpi-icon-wrap {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  /* El tiempo de rotación ahora se sincroniza automáticamente del global */
  will-change: transform;
}

.kpi-card:hover .kpi-icon-wrap {
  transform: rotate(-15deg) scale(1.15);
}

.kpi-value {
  font-family: 'Inter', sans-serif;
  font-size: 28px;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 4px;
  /* El color ahora se sincroniza del global */
}

.kpi-label { font-size: 12.5px; font-weight: 500; }

.section-card {
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08) !important;
  background: rgb(var(--v-theme-surface)) !important;
  /* El fondo ahora se sincroniza del global */
}

.section-card:hover {
  border-color: rgba(var(--v-theme-primary), 0.2) !important;
  box-shadow: 0 10px 40px -10px rgba(0,0,0,0.1) !important;
}

.section-title {
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  font-weight: 700;
}

.order-client { font-weight: 600; font-size: 13.5px; }
.order-number { font-size: 12px; }
.order-total  { font-weight: 700; font-size: 14px; margin-bottom: 4px; }

.recent-order-item {
  border-bottom: 1px solid rgba(255,255,255,0.04);
  transition: background 0.15s ease;
}
.recent-order-item:hover { background: rgba(var(--v-theme-primary), 0.04) !important; }

.stat-label { font-size: 13px; font-weight: 500; }
.stat-value { font-size: 13px; font-weight: 700; color: rgb(var(--v-theme-primary)); }
</style>
