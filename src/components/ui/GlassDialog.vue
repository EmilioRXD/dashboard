<template>
  <Teleport to="body">
    <Dialog.Root v-model="internalValue">
      <Transition name="dialog-scrim-fade">
        <div v-if="internalValue" class="glass-dialog-overlay" @click="internalValue = false" />
      </Transition>

      <Transition name="dialog-content">
        <Dialog.Content v-if="internalValue" class="glass-dialog-container">
          <v-card class="glass-dialog-card" :width="width" :max-width="maxWidth" elevation="24">
            <!-- Header premium -->
            <div class="glass-dialog-header">
              <Dialog.Title class="glass-dialog-title">
                <slot name="title">{{ title }}</slot>
              </Dialog.Title>
              <Dialog.Close class="glass-dialog-close-btn" @click="internalValue = false">
                <v-icon size="20">mdi-close</v-icon>
              </Dialog.Close>
            </div>

            <!-- Content Area -->
            <div class="glass-dialog-body custom-scrollbar">
              <Dialog.Description class="glass-dialog-description">
                <slot>{{ description }}</slot>
              </Dialog.Description>
            </div>

            <!-- Actions Footer -->
            <div v-if="$slots.actions" class="glass-dialog-actions">
              <slot name="actions"></slot>
            </div>
          </v-card>
        </Dialog.Content>
      </Transition>
    </Dialog.Root>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Dialog } from '@vuetify/v0/components'

interface Props {
  modelValue: boolean
  title?: string
  description?: string
  width?: string | number
  maxWidth?: string | number
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Diálogo',
  description: '',
  width: 'auto',
  maxWidth: 500,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const internalValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})
</script>

<style scoped>
.glass-dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  z-index: 2000;
}

.glass-dialog-container {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 2001;
}

.glass-dialog-card {
  pointer-events: auto;
  background: rgba(var(--v-theme-surface), 0.7) !important;
  backdrop-filter: blur(25px) saturate(180%);
  -webkit-backdrop-filter: blur(25px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 24px !important;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3) !important;
}

:deep(.v-theme--darkTheme) .glass-dialog-card {
  background: rgba(18, 18, 18, 0.6) !important;
  border: 1px solid rgba(255, 255, 255, 0.05) !important;
}

.glass-dialog-header {
  padding: 24px 24px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.glass-dialog-title {
  font-family: 'Outfit', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0;
  background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.glass-dialog-close-btn {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(var(--v-theme-surface-variant), 0.3);
  border: none;
  cursor: pointer;
  color: inherit;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.glass-dialog-close-btn:hover {
  background: rgba(var(--v-theme-error), 0.1);
  color: rgb(var(--v-theme-error));
  transform: rotate(90deg);
}

.glass-dialog-body {
  padding: 0 24px 24px;
  max-height: 70vh;
  overflow-y: auto;
}

.glass-dialog-description {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(var(--v-theme-on-surface), 0.8);
}

.glass-dialog-actions {
  padding: 16px 24px 24px;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  background: rgba(var(--v-theme-surface), 0.3);
}

/* Transiciones */
.dialog-scrim-fade-enter-active,
.dialog-scrim-fade-leave-active {
  transition: opacity 0.4s ease;
}
.dialog-scrim-fade-enter-from,
.dialog-scrim-fade-leave-to {
  opacity: 0;
}

.dialog-content-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.dialog-content-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.dialog-content-enter-from {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
}
.dialog-content-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

/* Scrollbar personalizada */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(var(--v-theme-primary), 0.2);
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(var(--v-theme-primary), 0.4);
}
</style>
