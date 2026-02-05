<template>
  <div id="section-header" class="flex items-center gap-2 border-b border-border-light dark:border-border-dark pb-2">
    <component :is="icon" class="w-6 h-6 text-primary dark:text-blue-400 shrink-0" />
    <h2 class="text-2xl font-bold text-slate-900 dark:text-white">{{ title }}</h2>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

interface Props {
  icon: Component
  title: string
}

defineProps<Props>()
</script>
