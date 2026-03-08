<template>
  <div class="page-skeleton pa-6">
    <v-skeleton-loader type="heading" class="mb-6" width="300" />
    <v-row>
      <v-col v-for="i in 4" :key="i" cols="12" sm="6" lg="3">
        <v-skeleton-loader type="card" rounded="xl" />
      </v-col>
    </v-row>
    <v-skeleton-loader type="table-heading, table-row-divider@6" class="mt-6" rounded="xl" />
  </div>
</template>

<script setup lang="ts">
// Skeleton de página para Suspense fallback
</script>
