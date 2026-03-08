<template>
  <v-dialog v-model="dialog" max-width="420" persistent>
    <v-card rounded="xl">
      <v-card-text class="pa-6">
        <div class="d-flex flex-column align-center text-center">
          <div class="confirm-icon-wrap mb-4" :class="`confirm-icon-wrap--${variant}`">
            <v-icon :color="variant" size="32">{{ variantIcon }}</v-icon>
          </div>
          <h3 class="confirm-title mb-2">{{ title }}</h3>
          <p class="confirm-message text-medium-emphasis">{{ message }}</p>
        </div>
      </v-card-text>

      <v-card-actions class="px-6 pb-6 gap-3">
        <v-btn
          variant="tonal"
          color="surface-variant"
          block
          rounded="lg"
          @click="cancel"
        >
          {{ cancelText }}
        </v-btn>
        <v-btn
          :color="variant"
          :loading="loading"
          variant="flat"
          block
          rounded="lg"
          @click="confirm"
        >
          {{ confirmText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue: boolean
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
  variant?: 'error' | 'warning' | 'info'
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '¿Estás seguro?',
  message: 'Esta acción no se puede deshacer.',
  confirmText: 'Confirmar',
  cancelText: 'Cancelar',
  variant: 'error',
  loading: false,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
}>()

const dialog = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

const variantIcon = computed(() => ({
  error: 'mdi-alert-circle-outline',
  warning: 'mdi-alert-outline',
  info: 'mdi-information-outline',
}[props.variant]))

function confirm(): void { emit('confirm') }
function cancel(): void {
  dialog.value = false
  emit('cancel')
}
</script>

<style scoped>
.confirm-icon-wrap {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.confirm-icon-wrap--error   { background: rgba(var(--v-theme-error), 0.12); }
.confirm-icon-wrap--warning { background: rgba(var(--v-theme-warning), 0.12); }
.confirm-icon-wrap--info    { background: rgba(var(--v-theme-info), 0.12); }

.confirm-title {
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  font-weight: 700;
}
.confirm-message {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  line-height: 1.6;
}
</style>
