<template>
  <div class="pedidos-view">
    <div class="page-header mb-6">
      <div class="d-flex align-center justify-space-between flex-wrap gap-3">
        <div>
          <h1 class="page-title">Pedidos</h1>
          <p class="page-subtitle text-medium-emphasis">Gestión y seguimiento de pedidos</p>
        </div>
        <div class="d-flex gap-2">
          <!-- Filtro por estado -->
          <v-select
            v-model="store.statusFilter"
            :items="statusOptions"
            placeholder="Todos los estados"
            clearable
            hide-details
            density="compact"
            style="min-width: 200px"
            rounded="lg"
            @update:model-value="reload"
          />
          <v-btn color="primary" variant="flat" rounded="lg" prepend-icon="mdi-plus" @click="dialogOpen = true">
            Nuevo Pedido
          </v-btn>
        </div>
      </div>
    </div>

    <BaseTable
      title="Lista de Pedidos"
      :headers="headers"
      :items="store.items"
      :loading="store.loading"
      :total="store.total"
      :page="store.page"
      :per-page="store.perPage"
      empty-icon="mdi-clipboard-off-outline"
      empty-title="Sin pedidos"
      empty-description="No hay pedidos registrados aún."
      @update:page="p => { store.page = p; reload() }"
      @search="v => { store.search = v; store.page = 1; reload() }"
    >
      <template #item.numero="{ item }">
        <span class="order-numero">#{{ item.numero }}</span>
      </template>
      <template #item.cliente_name="{ item }">
        <div class="d-flex align-center gap-2">
          <v-avatar color="primary" variant="tonal" size="32">
            <span class="text-caption font-weight-bold">{{ item.cliente_name.slice(0,2).toUpperCase() }}</span>
          </v-avatar>
          {{ item.cliente_name }}
        </div>
      </template>
      <template #item.total="{ item }">
        <span class="order-total">${{ Number(item.total).toFixed(2) }}</span>
      </template>
      <template #item.estado="{ item }">
        <v-menu>
          <template #activator="{ props }">
            <v-chip
              v-bind="props"
              :color="getStatusColor(item.estado)"
              size="small"
              variant="tonal"
              rounded="lg"
              style="cursor: pointer"
            >
              {{ getStatusLabel(item.estado) }}
              <v-icon end size="14">mdi-chevron-down</v-icon>
            </v-chip>
          </template>
          <v-list density="compact" nav rounded="lg" min-width="180">
            <v-list-item
              v-for="opt in statusOptions"
              :key="opt.value"
              :title="opt.title"
              rounded="lg"
              @click="changeStatus(item.id, opt.value)"
            />
          </v-list>
        </v-menu>
      </template>
      <template #item.created_at="{ item }">
        <span class="text-medium-emphasis">{{ formatDate(item.created_at) }}</span>
      </template>
      <template #item.actions="{ item }">
        <v-btn icon="mdi-delete-outline" size="small" variant="text" color="error" @click="openDelete(item)" />
      </template>
    </BaseTable>

    <ConfirmDialog
      v-model="deleteOpen"
      title="Eliminar Pedido"
      :message="`¿Eliminar el pedido #${selected?.numero}?`"
      :loading="store.loading"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { usePedidosStore } from '@/stores/pedidosStore'
import { useNotificationStore } from '@/stores/notificationStore'
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from '@/core/config'
import BaseTable from '@/components/tables/BaseTable.vue'
import ConfirmDialog from '@/components/feedback/ConfirmDialog.vue'
import type { DataTableHeader } from 'vuetify'
import type { Pedido, OrderStatus } from '@/core/types'

const store = usePedidosStore()
const notify = useNotificationStore()

onMounted(() => store.fetchAll())

const headers: DataTableHeader[] = [
  { title: '# Pedido',  key: 'numero',       sortable: false },
  { title: 'Cliente',   key: 'cliente_name', sortable: true  },
  { title: 'Total',     key: 'total',        sortable: true  },
  { title: 'Estado',    key: 'estado',       sortable: false },
  { title: 'Fecha',     key: 'created_at',   sortable: true  },
  { title: '',          key: 'actions',      sortable: false, align: 'end' },
]

const dialogOpen = ref(false)
const deleteOpen = ref(false)
const selected = ref<Pedido | null>(null)

const statusOptions: { title: string; value: OrderStatus }[] = [
  { title: 'Pendiente',    value: 'PENDIENTE' },
  { title: 'En Progreso',  value: 'EN_PROGRESO' },
  { title: 'Completado',   value: 'COMPLETADO' },
  { title: 'Cancelado',    value: 'CANCELADO' },
]

function reload() { store.fetchAll() }
function getStatusColor(s: OrderStatus): string { return ORDER_STATUS_COLORS[s] ?? 'default' }
function getStatusLabel(s: OrderStatus): string { return ORDER_STATUS_LABELS[s] ?? s }

async function changeStatus(id: number, status: OrderStatus): Promise<void> {
  const r = await store.updateStatus(id, status)
  if (r.success) notify.showSuccess('Estado actualizado')
  else notify.showError('Error al actualizar estado')
}

function openDelete(item: Pedido) { selected.value = item; deleteOpen.value = true }

async function confirmDelete(): Promise<void> {
  if (!selected.value) return
  const r = await store.remove(selected.value.id)
  if (r.success) { notify.showSuccess('Pedido eliminado'); deleteOpen.value = false }
  else notify.showError('Error al eliminar')
}

function formatDate(d: string): string {
  return new Date(d).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.page-title { font-family: 'Inter', sans-serif; font-size: 26px; font-weight: 800; margin-bottom: 4px; }
.page-subtitle { font-size: 14px; }
.order-numero { font-weight: 700; font-family: 'Inter', sans-serif; color: rgb(var(--v-theme-primary)); }
.order-total { font-weight: 700; color: rgb(var(--v-theme-success)); }
</style>
