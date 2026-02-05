<template>
  <div
    :id="id"
    class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm flex flex-col items-center justify-center"
  >
    <h3 v-if="title" class="text-sm font-semibold text-slate-500 mb-4 w-full text-left">
      {{ title }}
    </h3>
    <div class="relative w-28 h-28">
      <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
        <path
          class="text-slate-100 dark:text-slate-700"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          stroke-width="4"
        />
        <path
          class="text-secondary"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="currentColor"
          :stroke-dasharray="`${percentage}, 100`"
          stroke-width="4"
        />
      </svg>
      <div class="absolute inset-0 flex items-center justify-center">
        <span class="text-2xl font-bold text-slate-900 dark:text-white">{{ percentage }}%</span>
      </div>
    </div>
    <p v-if="subtitle" class="text-xs text-slate-500 mt-2">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  id?: string
  title?: string
  percentage: number
  subtitle?: string
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  title: undefined,
  subtitle: undefined,
})
</script>
