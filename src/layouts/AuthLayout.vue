<template>
  <v-main class="auth-layout">
    <div class="auth-bg">
      <div class="auth-orb auth-orb--1" />
      <div class="auth-orb auth-orb--2" />
      <div class="auth-orb auth-orb--3" />
    </div>
    <v-container class="auth-container" fluid>
      <slot />
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
// Sin lógica — diseño puramente decorativo
</script>

<style scoped>
.auth-layout {
  min-height: 100vh;
  background: rgb(var(--v-theme-background));
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.auth-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
}

.auth-orb--1 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, #6C63FF, transparent 70%);
  top: -200px;
  left: -200px;
  animation: float 8s ease-in-out infinite;
}

.auth-orb--2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #03DAC6, transparent 70%);
  bottom: -150px;
  right: -100px;
  animation: float 10s ease-in-out infinite reverse;
}

.auth-orb--3 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #FB8C00, transparent 70%);
  top: 50%;
  left: 60%;
  animation: float 12s ease-in-out infinite;
}

.auth-container {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-30px) scale(1.05); }
}
</style>
