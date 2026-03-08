<template>
  <v-card rounded="xl" elevation="0" class="base-table-card">
    <!-- ══ ENCABEZADO ══ -->
    <div class="table-header pa-4 pb-3">
      <div class="d-flex align-center flex-wrap gap-3">
        <!-- Título + contador -->
        <div>
          <h3 v-if="title" class="table-title">{{ title }}</h3>
          <p class="table-subtitle text-medium-emphasis">
            {{ total }} {{ total === 1 ? 'registro' : 'registros' }}
          </p>
        </div>

        <v-spacer />

        <!-- Búsqueda -->
        <v-text-field
          v-if="searchable"
          v-model="searchModel"
          placeholder="Buscar..."
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="compact"
          hide-details
          clearable
          rounded="lg"
          style="max-width: 280px"
          @update:model-value="onSearch"
        />

        <!-- Slot para acciones adicionales (botón Crear, filtros, etc.) -->
        <slot name="actions" />
      </div>
    </div>

    <!-- ══ TABLA ══ -->
    <v-data-table
      :headers="headers"
      :items="items"
      :loading="loading"
      :items-per-page="perPage"
      hide-default-footer
      class="base-table"
    >
      <!-- Loading skeleton -->
      <template #loading>
        <v-skeleton-loader v-for="i in 5" :key="i" type="table-row" />
      </template>

      <!-- Estado vacío -->
      <template #no-data>
        <EmptyState
          :icon="emptyIcon"
          :title="emptyTitle"
          :description="emptyDescription"
          :action-text="emptyActionText"
          @action="emit('create')"
        />
      </template>

      <!-- Pasar slots dinámicamente -->
      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps ?? {}" />
      </template>
    </v-data-table>

    <!-- ══ PAGINACIÓN ══ -->
    <div v-if="total > perPage" class="table-footer pa-4 pt-3">
      <div class="d-flex align-center justify-space-between flex-wrap gap-3">
        <span class="text-caption text-medium-emphasis">
          Mostrando {{ startRecord }}–{{ endRecord }} de {{ total }}
        </span>
        <v-pagination
          v-model="pageModel"
          :length="totalPages"
          :total-visible="5"
          density="compact"
          rounded="lg"
          active-color="primary"
        />
      </div>
    </div>
  </v-card>
</template>

<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed, ref } from 'vue'
import { useDebounceFn } from '@vueuse/core'
import EmptyState from '@/components/feedback/EmptyState.vue'
import type { DataTableHeader } from 'vuetify'

interface Props {
  title?: string
  headers: DataTableHeader[]
  items: T[]
  loading?: boolean
  total?: number
  page?: number
  perPage?: number
  searchable?: boolean
  emptyIcon?: string
  emptyTitle?: string
  emptyDescription?: string
  emptyActionText?: string
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  total: 0,
  page: 1,
  perPage: 10,
  searchable: true,
  emptyIcon: 'mdi-archive-outline',
  emptyTitle: 'Sin registros',
  emptyDescription: 'No hay datos para mostrar.',
  emptyActionText: 'Crear nuevo',
})

const emit = defineEmits<{
  (e: 'update:page', value: number): void
  (e: 'search', value: string): void
  (e: 'create'): void
}>()

const searchModel = ref('')

const pageModel = computed({
  get: () => props.page,
  set: (val) => emit('update:page', val),
})

const totalPages = computed(() => Math.ceil(props.total / props.perPage))
const startRecord = computed(() => (props.page - 1) * props.perPage + 1)
const endRecord = computed(() => Math.min(props.page * props.perPage, props.total))

// Debounce búsqueda — 350ms
const onSearch = useDebounceFn((value: string) => {
  emit('search', value ?? '')
}, 350)
</script>

<style scoped>
.base-table-card {
  border: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
  background: rgb(var(--v-theme-surface));
}

.table-title {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: 700;
}

.table-subtitle {
  font-size: 12px;
  margin-top: 2px;
}

:deep(.base-table .v-data-table__thead) {
  background: rgb(var(--v-theme-surface-variant));
}

:deep(.base-table th) {
  font-family: 'Inter', sans-serif !important;
  font-size: 11.5px !important;
  font-weight: 700 !important;
  text-transform: uppercase !important;
  letter-spacing: 0.06em !important;
  color: rgba(var(--v-theme-on-surface), 0.55) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
}

:deep(.base-table td) {
  font-family: 'Inter', sans-serif !important;
  font-size: 13.5px !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04) !important;
}

:deep(.base-table .v-data-table__tr:hover td) {
  background: rgba(var(--v-theme-primary), 0.04) !important;
}

.table-footer {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
</style>
