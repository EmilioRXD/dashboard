<template>
  <AuthLayout>
    <v-card class="error-card" rounded="2xl" max-width="440" width="100%">
      <v-card-text class="pa-10 text-center">
        <div class="error-icon-wrap mb-6">
          <v-icon color="error" size="48">mdi-shield-off-outline</v-icon>
        </div>
        <h1 class="error-code">403</h1>
        <h2 class="error-title">Acceso Denegado</h2>
        <p class="error-description text-medium-emphasis">
          No tienes permisos para acceder a esta sección.
        </p>
        <v-btn color="primary" variant="flat" rounded="lg" class="mt-6" @click="router.back()">
          <v-icon start>mdi-arrow-left</v-icon>
          Volver
        </v-btn>
      </v-card-text>
    </v-card>
  </AuthLayout>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import AuthLayout from '@/layouts/AuthLayout.vue'
const router = useRouter()
</script>

<style scoped>
.error-card {
  background: rgba(26, 29, 46, 0.85);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.error-icon-wrap {
  width: 88px;
  height: 88px;
  background: rgba(var(--v-theme-error), 0.1);
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.error-code {
  font-size: 64px;
  font-weight: 800;
  font-family: 'Inter', sans-serif;
  background: linear-gradient(135deg, #FF5252, #FF8A80);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 4px;
}
.error-title {
  font-size: 22px;
  font-weight: 700;
  font-family: 'Inter', sans-serif;
}
.error-description { font-size: 14px; margin-top: 8px; }
</style>
