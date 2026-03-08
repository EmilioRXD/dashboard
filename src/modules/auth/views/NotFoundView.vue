<template>
  <AuthLayout>
    <v-card class="error-card" rounded="2xl" max-width="440" width="100%">
      <v-card-text class="pa-10 text-center">
        <div class="error-icon-wrap mb-6">
          <v-icon color="primary" size="48">mdi-compass-off-outline</v-icon>
        </div>
        <h1 class="error-code">404</h1>
        <h2 class="error-title">Página no encontrada</h2>
        <p class="error-description text-medium-emphasis">
          La página que buscas no existe o ha sido movida.
        </p>
        <v-btn color="primary" variant="flat" rounded="lg" class="mt-6" :to="{ name: 'Dashboard' }">
          <v-icon start>mdi-home-outline</v-icon>
          Ir al Dashboard
        </v-btn>
      </v-card-text>
    </v-card>
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from '@/layouts/AuthLayout.vue'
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
  background: rgba(var(--v-theme-primary), 0.1);
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.error-code {
  font-size: 64px;
  font-weight: 800;
  font-family: 'Inter', sans-serif;
  background: linear-gradient(135deg, #6C63FF, #03DAC6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 4px;
}
.error-title { font-size: 22px; font-weight: 700; font-family: 'Inter', sans-serif; }
.error-description { font-size: 14px; margin-top: 8px; }
</style>
