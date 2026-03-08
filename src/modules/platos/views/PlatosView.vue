<template>
  <div class="platos-view">
    <div class="page-header mb-6">
      <div class="d-flex align-center justify-space-between flex-wrap gap-3">
        <div>
          <h1 class="page-title">Platos</h1>
          <p class="page-subtitle text-medium-emphasis">Administración del menú</p>
        </div>
        <v-btn color="primary" variant="flat" rounded="lg" prepend-icon="mdi-plus" @click="openCreate">Nuevo Plato</v-btn>
      </div>
    </div>

    <BaseTable
      title="Menú de Platos"
      :headers="headers"
      :items="store.items"
      :loading="store.loading"
      :total="store.total"
      :page="store.page"
      :per-page="store.perPage"
      empty-icon="mdi-food-off-outline"
      empty-title="Sin platos registrados"
      empty-description="Comienza agregando el primer plato al menú."
      empty-action-text="Agregar Plato"
      @update:page="p => { store.page = p; store.fetchAll() }"
      @search="v => { store.search = v; store.page = 1; store.fetchAll() }"
      @create="openCreate"
    >
      <template #item.name="{ item }">
        <div class="d-flex align-center gap-3">
          <v-avatar color="warning" variant="tonal" size="36">
            <v-icon size="18">mdi-food</v-icon>
          </v-avatar>
          <div>
            <div class="item-name">{{ item.name }}</div>
            <div class="item-desc text-medium-emphasis">{{ item.category }}</div>
          </div>
        </div>
      </template>
      <template #item.price="{ item }">
        <span class="price-badge">${{ Number(item.price).toFixed(2) }}</span>
      </template>
      <template #item.available="{ item }">
        <v-chip :color="item.available ? 'success' : 'error'" size="small" variant="tonal" rounded="lg">
          {{ item.available ? 'Disponible' : 'No disponible' }}
        </v-chip>
      </template>
      <template #item.actions="{ item }">
        <div class="d-flex gap-1">
          <v-btn icon="mdi-pencil-outline" size="small" variant="text" color="primary" @click="openEdit(item)" />
          <v-btn icon="mdi-delete-outline" size="small" variant="text" color="error" @click="openDelete(item)" />
        </div>
      </template>
    </BaseTable>

    <!-- Modal Crear/Editar -->
    <v-dialog v-model="dialogOpen" max-width="500" persistent>
      <v-card rounded="xl">
        <v-card-title class="pa-6 pb-4 dialog-title">
          {{ isEditing ? 'Editar Plato' : 'Nuevo Plato' }}
        </v-card-title>
        <v-divider opacity="0.08" />
        <v-card-text class="pa-6">
          <v-form ref="formRef">
            <v-row>
              <v-col cols="12"><v-text-field v-model="form.name" label="Nombre" :rules="[r.required]" hide-details="auto" /></v-col>
              <v-col cols="12"><v-textarea v-model="form.description" label="Descripción" rows="2" hide-details="auto" /></v-col>
              <v-col cols="6"><v-text-field v-model="form.price" type="number" label="Precio" prefix="$" :rules="[r.required]" hide-details="auto" /></v-col>
              <v-col cols="6"><v-text-field v-model="form.category" label="Categoría" :rules="[r.required]" hide-details="auto" /></v-col>
              <v-col cols="12"><v-switch v-model="form.available" label="Disponible" color="primary" inset hide-details /></v-col>
            </v-row>
          </v-form>
        </v-card-text>
        <v-divider opacity="0.08" />
        <v-card-actions class="pa-6 pt-4 gap-3">
          <v-btn variant="tonal" block rounded="lg" @click="dialogOpen = false">Cancelar</v-btn>
          <v-btn color="primary" variant="flat" block rounded="lg" :loading="store.loading" @click="save">
            {{ isEditing ? 'Guardar' : 'Crear' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <ConfirmDialog
      v-model="deleteOpen"
      title="Eliminar Plato"
      :message="`¿Eliminar '${selected?.name}'?`"
      confirm-text="Eliminar"
      :loading="store.loading"
      @confirm="confirmDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { usePlatosStore } from '@/stores/platosStore'
import { useNotificationStore } from '@/stores/notificationStore'
import BaseTable from '@/components/tables/BaseTable.vue'
import ConfirmDialog from '@/components/feedback/ConfirmDialog.vue'
import type { VForm } from 'vuetify/components'
import type { DataTableHeader } from 'vuetify'
import type { Plato } from '@/core/types'

const store = usePlatosStore()
const notify = useNotificationStore()

onMounted(() => store.fetchAll())

const headers: DataTableHeader[] = [
  { title: 'Plato',       key: 'name',      sortable: true },
  { title: 'Precio',      key: 'price',     sortable: true },
  { title: 'Estado',      key: 'available', sortable: false },
  { title: 'Acciones',    key: 'actions',   sortable: false, align: 'end' },
]

const dialogOpen = ref(false)
const deleteOpen = ref(false)
const isEditing = ref(false)
const selected = ref<Plato | null>(null)
const formRef = ref<InstanceType<typeof VForm>>()

const defaultForm = () => ({ name: '', description: '', price: 0, category: '', available: true, image: '' })
const form = reactive(defaultForm())
const r = { required: (v: string | number) => !!v || 'Requerido' }

function openCreate() { isEditing.value = false; Object.assign(form, defaultForm()); dialogOpen.value = true }
function openEdit(item: Plato) { isEditing.value = true; selected.value = item; Object.assign(form, item); dialogOpen.value = true }
function openDelete(item: Plato) { selected.value = item; deleteOpen.value = true }

async function save() {
  const v = await formRef.value?.validate()
  if (!v?.valid) return
  const result = isEditing.value && selected.value
    ? await store.update(selected.value.id, form)
    : await store.create(form)
  if (result.success) { notify.showSuccess(isEditing.value ? 'Plato actualizado' : 'Plato creado'); dialogOpen.value = false }
  else notify.showError('Error al guardar plato')
}

async function confirmDelete() {
  if (!selected.value) return
  const r = await store.remove(selected.value.id)
  if (r.success) { notify.showSuccess('Plato eliminado'); deleteOpen.value = false }
  else notify.showError('Error al eliminar')
}
</script>

<style scoped>
.page-title { font-family: 'Inter', sans-serif; font-size: 26px; font-weight: 800; margin-bottom: 4px; }
.page-subtitle { font-size: 14px; }
.item-name { font-weight: 600; font-size: 13.5px; }
.item-desc { font-size: 12px; }
.price-badge { font-weight: 700; color: rgb(var(--v-theme-success)); font-size: 14px; }
.dialog-title { font-family: 'Inter', sans-serif; font-size: 18px; font-weight: 700; }
</style>
