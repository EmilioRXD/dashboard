<template>
  <v-snackbar
    v-model="notificationStore.snackbar.show"
    :color="notificationStore.snackbar.color"
    :timeout="notificationStore.snackbar.timeout"
    location="bottom right"
    rounded="lg"
    elevation="4"
    min-width="320"
  >
    <div class="d-flex align-center gap-3">
      <v-icon v-if="notificationStore.snackbar.icon" size="20">
        {{ notificationStore.snackbar.icon }}
      </v-icon>
      <span class="snackbar-text">{{ notificationStore.snackbar.message }}</span>
    </div>

    <template #actions>
      <v-btn variant="text" icon="mdi-close" size="small" @click="notificationStore.hide()" />
    </template>
  </v-snackbar>
</template>

<script setup lang="ts">
import { useNotificationStore } from '@/stores/notificationStore'
const notificationStore = useNotificationStore()
</script>

<style scoped>
.snackbar-text {
  font-family: 'Inter', sans-serif;
  font-size: 13.5px;
  font-weight: 500;
}
</style>
