<template>
  <div class="usuarios-view">
    <!-- Encabezado de página -->
    <div class="page-header mb-6">
      <div class="d-flex align-center justify-space-between flex-wrap gap-3">
        <div>
          <h1 class="page-title">Usuarios</h1>
          <p class="page-subtitle text-medium-emphasis">Gestión de usuarios del sistema</p>
        </div>
        <v-btn
          color="primary"
          variant="flat"
          rounded="lg"
          prepend-icon="mdi-plus"
          @click="openCreateDialog"
        >
          Nuevo Usuario
        </v-btn>
      </div>
    </div>

    <!-- Tabla -->
    <BaseTable
      title="Lista de Usuarios"
      :headers="headers"
      :items="store.items"
      :loading="store.loading"
      :total="store.total"
      :page="store.page"
      :per-page="store.perPage"
      empty-icon="mdi-account-group-outline"
      empty-title="Sin usuarios registrados"
      empty-description="Comienza creando el primer usuario del sistema."
      empty-action-text="Crear Usuario"
      @update:page="onPageChange"
      @search="onSearch"
      @create="openCreateDialog"
    >
      <!-- Columna: Avatar + Nombre -->
      <template #item.name="{ item }">
        <div class="d-flex align-center gap-3">
          <v-avatar color="primary" size="36" variant="tonal">
            <span class="text-caption font-weight-bold">
              {{ getInitials(item.name) }}
            </span>
          </v-avatar>
          <div>
            <div class="item-name">{{ item.name }}</div>
            <div class="item-email text-medium-emphasis">{{ item.email }}</div>
          </div>
        </div>
      </template>

      <!-- Columna: Rol -->
      <template #item.role="{ item }">
        <v-chip
          :color="item.role === 'ADMIN' ? 'primary' : 'secondary'"
          size="small"
          variant="tonal"
          rounded="lg"
        >
          <v-icon start size="14">
            {{ item.role === 'ADMIN' ? 'mdi-shield-account' : 'mdi-account' }}
          </v-icon>
          {{ item.role }}
        </v-chip>
      </template>

      <!-- Columna: Estado -->
      <template #item.active="{ item }">
        <v-chip
          :color="item.active ? 'success' : 'error'"
          size="small"
          variant="tonal"
          rounded="lg"
        >
          <v-icon start size="12">
            {{ item.active ? 'mdi-check-circle' : 'mdi-close-circle' }}
          </v-icon>
          {{ item.active ? 'Activo' : 'Inactivo' }}
        </v-chip>
      </template>

      <!-- Columna: Fecha -->
      <template #item.created_at="{ item }">
        <span class="text-medium-emphasis">{{ formatDate(item.created_at) }}</span>
      </template>

      <!-- Columna: Acciones -->
      <template #item.actions="{ item }">
        <div class="d-flex gap-1">
          <v-btn
            icon="mdi-pencil-outline"
            size="small"
            variant="text"
            color="primary"
            @click="openEditDialog(item)"
          />
          <v-btn
            icon="mdi-delete-outline"
            size="small"
            variant="text"
            color="error"
            @click="openDeleteDialog(item)"
          />
        </div>
      </template>
    </BaseTable>

    <!-- Modal: Crear / Editar -->
    <v-dialog v-model="dialogOpen" max-width="520" persistent>
      <v-card rounded="xl">
        <v-card-title class="dialog-title pa-6 pb-4">
          <v-icon start :color="isEditing ? 'primary' : 'success'">
            {{ isEditing ? 'mdi-pencil' : 'mdi-plus-circle' }}
          </v-icon>
          {{ isEditing ? 'Editar Usuario' : 'Nuevo Usuario' }}
        </v-card-title>
        <v-divider opacity="0.08" />

        <v-card-text class="pa-6">
          <v-form ref="formRef" @submit.prevent="saveUser">
            <v-row>
              <v-col cols="12">
                <v-text-field
                  v-model="formData.name"
                  label="Nombre completo"
                  prepend-inner-icon="mdi-account-outline"
                  :rules="[rules.required]"
                  hide-details="auto"
                />
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="formData.email"
                  type="email"
                  label="Correo electrónico"
                  prepend-inner-icon="mdi-email-outline"
                  :rules="[rules.required, rules.email]"
                  hide-details="auto"
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="formData.role"
                  label="Rol"
                  :items="roleOptions"
                  prepend-inner-icon="mdi-shield-outline"
                  :rules="[rules.required]"
                  hide-details="auto"
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="formData.phone"
                  label="Teléfono"
                  prepend-inner-icon="mdi-phone-outline"
                  hide-details="auto"
                />
              </v-col>
              <v-col v-if="!isEditing" cols="12">
                <v-text-field
                  v-model="formData.password"
                  :type="showPassword ? 'text' : 'password'"
                  label="Contraseña"
                  prepend-inner-icon="mdi-lock-outline"
                  :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                  :rules="[rules.required, rules.minLength]"
                  hide-details="auto"
                  @click:append-inner="showPassword = !showPassword"
                />
              </v-col>
              <v-col cols="12">
                <v-switch
                  v-model="formData.active"
                  label="Usuario activo"
                  color="primary"
                  hide-details
                  inset
                />
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>

        <v-divider opacity="0.08" />
        <v-card-actions class="pa-6 pt-4 gap-3">
          <v-btn variant="tonal" block rounded="lg" @click="closeDialog">Cancelar</v-btn>
          <v-btn
            color="primary"
            variant="flat"
            block
            rounded="lg"
            :loading="store.loading"
            @click="saveUser"
          >
            {{ isEditing ? 'Guardar Cambios' : 'Crear Usuario' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Confirmar Eliminar -->
    <ConfirmDialog
      v-model="deleteDialogOpen"
      title="Eliminar Usuario"
      :message="`¿Seguro que quieres eliminar a '${selectedUser?.name}'? Esta acción no se puede deshacer.`"
      confirm-text="Eliminar"
      :loading="store.loading"
      @confirm="confirmDelete"
      @cancel="deleteDialogOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useUsuariosStore } from '@/stores/usuariosStore'
import { useNotificationStore } from '@/stores/notificationStore'
import BaseTable from '@/components/tables/BaseTable.vue'
import ConfirmDialog from '@/components/feedback/ConfirmDialog.vue'
import type { VForm } from 'vuetify/components'
import type { DataTableHeader } from 'vuetify'
import type { Usuario, UsuarioPayload, Role } from '@/core/types'

const store = useUsuariosStore()
const notify = useNotificationStore()

onMounted(() => store.fetchAll())

// ══ TABLA ══
const headers: DataTableHeader[] = [
  { title: 'Usuario',     key: 'name',       sortable: true  },
  { title: 'Rol',        key: 'role',       sortable: true  },
  { title: 'Estado',     key: 'active',     sortable: false },
  { title: 'Registrado', key: 'created_at', sortable: true  },
  { title: 'Acciones',   key: 'actions',    sortable: false, align: 'end' },
]

// ══ FORM ══
const formRef = ref<InstanceType<typeof VForm>>()
const dialogOpen = ref(false)
const isEditing = ref(false)
const showPassword = ref(false)
const selectedUser = ref<Usuario | null>(null)

const defaultForm = (): UsuarioPayload & { password?: string } => ({
  name: '', email: '', role: 'EMPLEADO' as Role, phone: '', active: true, password: '',
})
const formData = reactive<UsuarioPayload & { password?: string }>(defaultForm())

const roleOptions = [
  { title: 'Administrador', value: 'ADMIN' },
  { title: 'Empleado',      value: 'EMPLEADO' },
]

const rules = {
  required:  (v: string) => !!v || 'Campo requerido',
  email:     (v: string) => /.+@.+\..+/.test(v) || 'Email inválido',
  minLength: (v: string) => v.length >= 8 || 'Mínimo 8 caracteres',
}

function openCreateDialog(): void {
  isEditing.value = false
  selectedUser.value = null
  Object.assign(formData, defaultForm())
  dialogOpen.value = true
}

function openEditDialog(user: Usuario): void {
  isEditing.value = true
  selectedUser.value = user
  Object.assign(formData, { name: user.name, email: user.email, role: user.role, phone: user.phone ?? '', active: user.active })
  dialogOpen.value = true
}

function closeDialog(): void {
  dialogOpen.value = false
  formRef.value?.reset()
}

async function saveUser(): Promise<void> {
  const validation = await formRef.value?.validate()
  if (!validation?.valid) return

  if (isEditing.value && selectedUser.value) {
    const result = await store.update(selectedUser.value.id, formData)
    if (result.success) {
      notify.showSuccess('Usuario actualizado correctamente')
      closeDialog()
    } else {
      notify.showError('Error al actualizar el usuario')
    }
  } else {
    const result = await store.create(formData)
    if (result.success) {
      notify.showSuccess('Usuario creado correctamente')
      closeDialog()
    } else {
      notify.showError('Error al crear el usuario')
    }
  }
}

// ══ ELIMINAR ══
const deleteDialogOpen = ref(false)

function openDeleteDialog(user: Usuario): void {
  selectedUser.value = user
  deleteDialogOpen.value = true
}

async function confirmDelete(): Promise<void> {
  if (!selectedUser.value) return
  const result = await store.remove(selectedUser.value.id)
  if (result.success) {
    notify.showSuccess('Usuario eliminado')
    deleteDialogOpen.value = false
  } else {
    notify.showError('Error al eliminar el usuario')
  }
}

// ══ PAGINACIÓN / BÚSQUEDA ══
function onPageChange(page: number): void {
  store.page = page
  store.fetchAll()
}

function onSearch(value: string): void {
  store.search = value
  store.page = 1
  store.fetchAll()
}

// ══ UTILS ══
function getInitials(name: string): string {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>

<style scoped>
.page-title {
  font-family: 'Inter', sans-serif;
  font-size: 26px;
  font-weight: 800;
  margin-bottom: 4px;
}
.page-subtitle { font-size: 14px; }

.item-name  { font-weight: 600; font-size: 13.5px; }
.item-email { font-size: 12px; }

.dialog-title {
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 700;
}
</style>
