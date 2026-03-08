<template>
  <v-app>
    <router-view />
    <!-- Notificaciones globales -->
    <AppSnackbar />
  </v-app>
</template>

<script setup lang="ts">
import AppSnackbar from '@/components/feedback/AppSnackbar.vue'
</script>
