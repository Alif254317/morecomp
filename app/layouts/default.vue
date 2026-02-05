<template>
  <div id="default-layout" class="min-h-screen bg-background-light dark:bg-background-dark">
    <AppSidebar />
    <main class="ml-64 p-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import AppSidebar from '~/components/AppSidebar.vue'
</script>
