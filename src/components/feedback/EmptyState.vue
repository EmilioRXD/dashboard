<template>
  <div class="empty-state">
    <v-icon :size="iconSize" color="medium-emphasis" class="mb-4">{{ icon }}</v-icon>
    <h3 class="empty-title">{{ title }}</h3>
    <p class="empty-description text-medium-emphasis">{{ description }}</p>
    <v-btn
      v-if="actionText"
      :color="actionColor"
      variant="flat"
      rounded="lg"
      class="mt-4"
      :prepend-icon="actionIcon"
      @click="emit('action')"
    >
      {{ actionText }}
    </v-btn>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  icon?: string
  title?: string
  description?: string
  actionText?: string
  actionIcon?: string
  actionColor?: string
  iconSize?: number
}>(), {
  icon: 'mdi-archive-outline',
  title: 'Sin resultados',
  description: 'No hay datos para mostrar en este momento.',
  actionText: '',
  actionIcon: 'mdi-plus',
  actionColor: 'primary',
  iconSize: 64,
})

const emit = defineEmits<{ (e: 'action'): void }>()
</script>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 24px;
  text-align: center;
}
.empty-title {
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
}
.empty-description {
  font-size: 14px;
  max-width: 360px;
  line-height: 1.6;
}
</style>
