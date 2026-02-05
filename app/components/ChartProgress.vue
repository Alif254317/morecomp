<template>
  <div :id="id">
    <div class="flex justify-between text-xs mb-1">
      <span class="text-slate-700 dark:text-slate-300">{{ label }}</span>
      <span class="font-medium text-slate-900 dark:text-white">{{ percentage }}%</span>
    </div>
    <div class="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
      <div
        :class="['h-2 rounded-full', colorClass]"
        :style="{ width: `${percentage}%` }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  id?: string
  label: string
  percentage: number
  color?: 'indigo' | 'purple' | 'teal' | 'blue' | 'green' | 'orange'
}

const props = withDefaults(defineProps<Props>(), {
  id: undefined,
  color: 'indigo',
})

const colorClass = computed(() => {
  const map: Record<string, string> = {
    indigo: 'bg-indigo-500',
    purple: 'bg-purple-500',
    teal: 'bg-teal-500',
    blue: 'bg-secondary',
    green: 'bg-success',
    orange: 'bg-warning',
  }
  return map[props.color]
})
</script>
