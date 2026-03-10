<template>
  <v-main class="auth-layout">
    <div class="auth-bg">
      <div class="auth-orb auth-orb--1" />
      <div class="auth-orb auth-orb--2" />
      <div class="auth-orb auth-orb--3" />
      <div class="auth-mesh" />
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

.auth-mesh {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(at 10% 20%, rgba(var(--v-theme-primary), 0.3) 0px, transparent 50%),
    radial-gradient(at 85% 5%, rgba(var(--v-theme-secondary), 0.25) 0px, transparent 50%),
    radial-gradient(at 95% 95%, rgba(var(--v-theme-primary), 0.2) 0px, transparent 55%),
    radial-gradient(at 5% 95%, rgba(var(--v-theme-secondary), 0.2) 0px, transparent 50%),
    radial-gradient(at 50% 50%, rgba(108, 99, 255, 0.15) 0px, transparent 60%);
  filter: blur(80px);
  opacity: 0.9;
}

.auth-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.45;
}

.auth-orb--1 {
  width: 1000px;
  height: 1000px;
  background: radial-gradient(circle, rgba(var(--v-theme-primary), 0.6), transparent 70%);
  top: -300px;
  left: -200px;
  animation: float 16s ease-in-out infinite;
}

.auth-orb--2 {
  width: 800px;
  height: 800px;
  background: radial-gradient(circle, rgba(var(--v-theme-secondary), 0.5), transparent 70%);
  bottom: -200px;
  right: -50px;
  animation: float 20s ease-in-out infinite reverse;
}

.auth-orb--3 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(251, 140, 0, 0.3), transparent 70%);
  top: 40%;
  left: 60%;
  animation: float 18s ease-in-out infinite;
}

.auth-container {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

@keyframes float {
  0%,
  100% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}
</style>
