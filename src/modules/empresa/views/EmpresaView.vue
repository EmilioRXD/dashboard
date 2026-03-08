<template>
  <div class="empresa-view">
    <div class="page-header mb-6">
      <h1 class="page-title">Configuración de Empresa</h1>
      <p class="page-subtitle text-medium-emphasis">Gestiona la información general de tu empresa</p>
    </div>

    <v-row>
      <v-col cols="12" lg="8">
        <v-card rounded="xl" elevation="0" class="form-card">
          <v-card-title class="pa-6 pb-4 section-title">
            <v-icon start color="primary">mdi-office-building-outline</v-icon>
            Información General
          </v-card-title>
          <v-divider opacity="0.06" />
          <v-card-text class="pa-6">
            <v-skeleton-loader v-if="store.loading && !store.empresa" type="article" />
            <v-form v-else ref="formRef" @submit.prevent="save">
              <v-row>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.name" label="Nombre de empresa" prepend-inner-icon="mdi-office-building" :rules="[rules.required]" hide-details="auto" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.ruc" label="RUC / NIT" prepend-inner-icon="mdi-identifier" hide-details="auto" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.email" type="email" label="Email" prepend-inner-icon="mdi-email-outline" :rules="[rules.required, rules.email]" hide-details="auto" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-text-field v-model="form.phone" label="Teléfono" prepend-inner-icon="mdi-phone-outline" hide-details="auto" />
                </v-col>
                <v-col cols="12">
                  <v-text-field v-model="form.address" label="Dirección" prepend-inner-icon="mdi-map-marker-outline" hide-details="auto" />
                </v-col>
              </v-row>
            </v-form>
          </v-card-text>
          <v-divider opacity="0.06" />
          <v-card-actions class="pa-6">
            <v-spacer />
            <v-btn color="primary" variant="flat" rounded="lg" :loading="store.loading" @click="save">
              <v-icon start>mdi-content-save-outline</v-icon>
              Guardar Cambios
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <v-col cols="12" lg="4">
        <v-card rounded="xl" elevation="0" class="form-card">
          <v-card-title class="pa-6 pb-4 section-title">
            <v-icon start color="primary">mdi-image-outline</v-icon>
            Logo de Empresa
          </v-card-title>
          <v-divider opacity="0.06" />
          <v-card-text class="pa-6 text-center">
            <v-avatar size="100" color="primary" variant="tonal" class="mb-4">
              <v-icon size="44">mdi-office-building</v-icon>
            </v-avatar>
            <p class="text-caption text-medium-emphasis mb-4">JPG, PNG o SVG. Máx 2MB</p>
            <v-btn variant="tonal" color="primary" rounded="lg" prepend-icon="mdi-upload">
              Subir Logo
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted, watch, ref } from 'vue'
import { useEmpresaStore } from '@/stores/empresaStore'
import { useNotificationStore } from '@/stores/notificationStore'
import type { VForm } from 'vuetify/components'

const store = useEmpresaStore()
const notify = useNotificationStore()
const formRef = ref<InstanceType<typeof VForm>>()

const form = reactive({ name: '', email: '', phone: '', address: '', ruc: '' })

const rules = {
  required: (v: string) => !!v || 'Campo requerido',
  email: (v: string) => /.+@.+\..+/.test(v) || 'Email inválido',
}

onMounted(async () => {
  await store.fetchEmpresa()
  if (store.empresa) Object.assign(form, store.empresa)
})

watch(() => store.empresa, (val) => { if (val) Object.assign(form, val) })

async function save(): Promise<void> {
  const v = await formRef.value?.validate()
  if (!v?.valid) return
  const result = await store.updateEmpresa(form)
  if (result.success) notify.showSuccess('Empresa actualizada correctamente')
  else notify.showError('Error al actualizar empresa')
}
</script>

<style scoped>
.page-title { font-family: 'Inter', sans-serif; font-size: 26px; font-weight: 800; margin-bottom: 4px; }
.page-subtitle { font-size: 14px; }
.form-card { border: 1px solid rgba(255,255,255,0.06); background: rgb(var(--v-theme-surface)); }
.section-title { font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 700; }
</style>
