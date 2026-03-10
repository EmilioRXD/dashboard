<template>
  <v-app>
    <router-view />
    <!-- Notificaciones globales -->
    <AppSnackbar />
  </v-app>
</template>

<script setup lang="ts">
import { setupAppConfig } from '@/composables/useAppConfig'
import AppSnackbar from '@/components/feedback/AppSnackbar.vue'

// Initialize and provide global config (theme, etc)
setupAppConfig()
</script>
