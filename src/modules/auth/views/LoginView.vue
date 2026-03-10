<template>
  <AuthLayout>
    <div class="login-wrapper">
      <v-card class="login-card" rounded="xl" max-width="420" width="100%">
        <!-- Logo / Encabezado -->
        <div class="login-header pa-8 pb-6 text-center">
          <div class="brand-display mb-6">
            <div class="brand-icon-wrapper">
              <v-icon color="primary" size="32">mdi-chef-hat</v-icon>
            </div>
            <div class="brand-info text-left ml-4">
              <div class="brand-name">AdminPanel</div>
              <div class="brand-tagline">Gestión Inteligente</div>
            </div>
          </div>
          <h1 class="login-title">Bienvenido de vuelta</h1>
          <p class="login-subtitle">Ingresa tus credenciales para continuar</p>
        </div>

        <!-- Formulario -->
        <v-card-text class="px-8 pb-8">
          <v-form ref="formRef" @submit.prevent="handleLogin">
            <!-- Email -->
            <div class="field-group mb-5">
              <label class="field-label mb-2 d-block">Correo electrónico</label>
              <v-text-field
                v-model="form.email"
                type="email"
                placeholder="admin@empresa.com"
                prepend-inner-icon="mdi-email-outline"
                :rules="[rules.required, rules.email]"
                hide-details="auto"
                variant="outlined"
                class="glass-input"
                rounded="lg"
                autofocus
              />
            </div>

            <!-- Contraseña -->
            <div class="field-group mb-8">
              <div class="d-flex justify-space-between align-center mb-2">
                <label class="field-label">Contraseña</label>
                <a href="#" class="forgot-link">¿Olvidaste tu contraseña?</a>
              </div>
              <v-text-field
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                prepend-inner-icon="mdi-lock-outline"
                :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                :rules="[rules.required]"
                hide-details="auto"
                variant="outlined"
                class="glass-input"
                rounded="lg"
                @click:append-inner="showPassword = !showPassword"
              />
            </div>

            <!-- Error de API -->
            <v-slide-y-transition>
              <v-alert
                v-if="authStore.error"
                type="error"
                variant="tonal"
                rounded="xl"
                density="comfortable"
                class="mb-6 auth-alert"
                closable
                @click:close="authStore.clearError()"
              >
                {{ authStore.error }}
              </v-alert>
            </v-slide-y-transition>

            <!-- Botón login -->
            <v-btn
              type="submit"
              color="primary"
              height="52"
              block
              :loading="authStore.loading"
              class="login-btn action-btn--primary"
              rounded="lg"
              elevation="0"
            >
              <span class="font-weight-bold">Iniciar Sesión</span>
            </v-btn>
          </v-form>

          <!-- Demo Credentials -->
          <div class="demo-section mt-8">
            <div class="d-flex align-center mb-4">
              <v-divider />
              <span class="demo-label px-3">Acceso Demo</span>
              <v-divider />
            </div>
            <div class="d-flex ga-3">
              <v-btn
                variant="tonal"
                color="secondary"
                height="40"
                style="flex: 1"
                rounded="lg"
                class="demo-btn"
                @click="fillDemo('ADMIN')"
              >
                Admin
              </v-btn>
              <v-btn
                variant="tonal"
                color="primary"
                height="40"
                style="flex: 1"
                rounded="lg"
                class="demo-btn"
                @click="fillDemo('EMPLEADO')"
              >
                Empleado
              </v-btn>
            </div>
          </div>
        </v-card-text>
      </v-card>

      <!-- Footer -->
      <div class="auth-footer mt-6 text-center">
        <p class="text-caption text-medium-emphasis">
          © 2026 AdminPanel · Sistema de Gestión Gastronómica
        </p>
      </div>
    </div>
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
  required: (v: string) => !!v || 'Campo requerido',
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
.login-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.login-card {
  background: rgba(var(--v-theme-surface), 0.75) !important;
  backdrop-filter: blur(25px) saturate(180%);
  -webkit-backdrop-filter: blur(25px) saturate(180%);
  border: 1px solid rgba(var(--v-theme-on-surface), 0.1) !important;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15) !important;
  transition: all 0.3s ease;
}

:deep(.v-theme--darkTheme) .login-card {
  background: rgba(18, 18, 18, 0.6) !important;
}

.brand-display {
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-icon-wrapper {
  width: 52px;
  height: 52px;
  background: rgba(var(--v-theme-primary), 0.12);
  border: 1px solid rgba(var(--v-theme-primary), 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-name {
  font-family: 'Outfit', sans-serif;
  font-size: 20px;
  font-weight: 800;
  color: rgb(var(--v-theme-on-surface));
  line-height: 1.1;
}

.brand-tagline {
  font-size: 11px;
  font-weight: 600;
  color: rgb(var(--v-theme-primary));
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.login-title {
  font-family: 'Outfit', sans-serif;
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 4px;
  background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.login-subtitle {
  font-size: 14px;
  color: rgba(var(--v-theme-on-surface), 0.6);
}

.field-label {
  font-size: 12px;
  font-weight: 600;
  color: rgb(var(--v-theme-on-surface));
  opacity: 0.8;
}

.forgot-link {
  font-size: 11px;
  color: rgb(var(--v-theme-primary));
  text-decoration: none;
  font-weight: 600;
}

.glass-input :deep(.v-field) {
  background: rgba(var(--v-theme-on-surface), 0.03) !important;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.08) !important;
  transition: all 0.2s ease;
}

.glass-input :deep(.v-field__outline) {
  display: none;
}

.glass-input :deep(.v-field--focused) {
  border-color: rgba(var(--v-theme-primary), 0.5) !important;
  background: rgba(var(--v-theme-on-surface), 0.05) !important;
}

.action-btn--primary {
  background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, #a78bfa 100%) !important;
  color: white !important;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.action-btn--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(var(--v-theme-primary), 0.3) !important;
}

.demo-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(var(--v-theme-on-surface), 0.3);
}

.demo-btn {
  font-size: 12px !important;
  font-weight: 600;
}

.auth-footer p {
  opacity: 0.7;
}

@media (max-width: 480px) {
  .login-card {
    border-radius: 20px !important;
  }
}
</style>
