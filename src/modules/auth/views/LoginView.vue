<template>
  <AuthLayout>
    <v-card class="login-card" rounded="2xl" max-width="440" width="100%">
      <!-- Logo / Encabezado -->
      <div class="login-header pa-8 pb-6">
        <div class="login-logo mb-5">
          <v-icon color="primary" size="36">mdi-chef-hat</v-icon>
        </div>
        <h1 class="login-title">Bienvenido de vuelta</h1>
        <p class="login-subtitle text-medium-emphasis">
          Ingresa tus credenciales para acceder al panel
        </p>
      </div>

      <!-- Formulario -->
      <v-card-text class="px-8 pb-8">
        <v-form ref="formRef" @submit.prevent="handleLogin">
          <!-- Email -->
          <div class="field-group mb-4">
            <label class="field-label">Correo electrónico</label>
            <v-text-field
              v-model="form.email"
              type="email"
              placeholder="admin@empresa.com"
              prepend-inner-icon="mdi-email-outline"
              :rules="[rules.required, rules.email]"
              hide-details="auto"
              autofocus
            />
          </div>

          <!-- Contraseña -->
          <div class="field-group mb-6">
            <label class="field-label">Contraseña</label>
            <v-text-field
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="••••••••"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
              :rules="[rules.required]"
              hide-details="auto"
              @click:append-inner="showPassword = !showPassword"
            />
          </div>

          <!-- Error de API -->
          <v-alert
            v-if="authStore.error"
            type="error"
            variant="tonal"
            rounded="lg"
            density="compact"
            class="mb-4"
            :text="authStore.error"
            @click:close="authStore.clearError()"
            closable
          />

          <!-- Botón login -->
          <v-btn
            type="submit"
            color="primary"
            size="large"
            block
            :loading="authStore.loading"
            elevation="0"
          >
            <v-icon start>mdi-login</v-icon>
            Iniciar Sesión
          </v-btn>
        </v-form>

        <!-- Demo Credentials -->
        <div class="demo-section mt-6">
          <v-divider class="mb-4">
            <template #default>
              <span class="demo-label">Credenciales demo</span>
            </template>
          </v-divider>
          <div class="d-flex gap-3">
            <v-btn
              variant="tonal"
              color="primary"
              density="comfortable"
              block
              rounded="lg"
              @click="fillDemo('ADMIN')"
            >
              <v-icon start size="16">mdi-shield-account</v-icon>
              Admin
            </v-btn>
            <v-btn
              variant="tonal"
              color="secondary"
              density="comfortable"
              block
              rounded="lg"
              @click="fillDemo('EMPLEADO')"
            >
              <v-icon start size="16">mdi-account</v-icon>
              Empleado
            </v-btn>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import AuthLayout from '@/layouts/AuthLayout.vue'
import type { VForm } from 'vuetify/components'

const router = useRouter()
const authStore = useAuthStore()

const formRef = ref<InstanceType<typeof VForm>>()
const showPassword = ref(false)

const form = reactive({ email: '', password: '' })

const rules = {
  required: (v: string) => !!v || 'Este campo es requerido',
  email: (v: string) => /^[^@]+@[^@]+\.[^@]+$/.test(v) || 'Email inválido',
}

async function handleLogin(): Promise<void> {
  const validation = await formRef.value?.validate()
  if (!validation?.valid) return

  const result = await authStore.login(form)
  if (result.success) {
    const redirect = router.currentRoute.value.query.redirect as string
    router.push(redirect || { name: 'Dashboard' })
  }
}

function fillDemo(role: 'ADMIN' | 'EMPLEADO'): void {
  form.email = role === 'ADMIN' ? 'admin@demo.com' : 'empleado@demo.com'
  form.password = 'demo1234'
}
</script>

<style scoped>
.login-card {
  background: rgba(26, 29, 46, 0.85);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 24px 48px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(108, 99, 255, 0.1) inset;
}

.login-header {
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.login-logo {
  width: 60px;
  height: 60px;
  background: rgba(108, 99, 255, 0.12);
  border-radius: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(108, 99, 255, 0.25);
}

.login-title {
  font-family: 'Inter', sans-serif;
  font-size: 24px;
  font-weight: 800;
  margin-bottom: 6px;
}

.login-subtitle {
  font-size: 14px;
  line-height: 1.5;
}

.field-label {
  display: block;
  font-family: 'Inter', sans-serif;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
  color: rgb(var(--v-theme-on-surface));
}

.demo-label {
  font-size: 12px;
  color: rgba(var(--v-theme-on-surface), 0.4);
  padding: 0 12px;
}
</style>
