<template>
  <div
    :id="id"
    :class="[
      'rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border',
      bgClasses,
    ]"
  >
    <div class="flex justify-between items-start mb-4">
      <span class="text-sm font-medium text-slate-600 dark:text-slate-300">{{ title }}</span>
      <div :class="['w-8 h-8 rounded-full flex items-center justify-center', iconBgClasses]">
        <component :is="icon" class="w-[18px] h-[18px] shrink-0" />
      </div>
    </div>
    <div class="space-y-1">
      <div class="text-2xl font-bold text-slate-900 dark:text-white">{{ value }}</div>
      <p v-if="subtitle" class="text-xs text-slate-500 dark:text-slate-400">{{ subtitle }}</p>
      <p v-if="trend" :class="['text-xs font-medium flex items-center gap-1 mt-2', trendColor]">
        <component v-if="trendIcon" :is="trendIcon" class="w-[14px] h-[14px] shrink-0" />
        {{ trend }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'

interface Props {
  id?: string
  title: string
  value: string
  subtitle?: string
  icon: Component
  variant?: 'orange' | 'yellow' | 'red' | 'blue'
  trend?: string
  trendIcon?: Component
}

const props = withDefaults(defineProps<Props>(), {
  id: undefined,
  subtitle: undefined,
  variant: 'blue',
  trend: undefined,
  trendIcon: undefined,
})

const bgClasses = computed(() => {
  const map = {
    orange: 'bg-kpi-orange-bg dark:bg-orange-900/10 border-orange-100 dark:border-orange-900/30',
    yellow: 'bg-kpi-orange-bg dark:bg-yellow-900/10 border-yellow-100 dark:border-yellow-900/30',
    red: 'bg-kpi-red-bg dark:bg-red-900/10 border-red-100 dark:border-red-900/30',
    blue: 'bg-kpi-blue-bg dark:bg-slate-800/50 border-slate-100 dark:border-slate-700',
  }
  return map[props.variant]
})

const iconBgClasses = computed(() => {
  const map = {
    orange: 'bg-orange-100 dark:bg-orange-900/40 text-orange-500 dark:text-orange-400',
    yellow: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400',
    red: 'bg-red-100 dark:bg-red-900/40 text-error',
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-primary dark:text-blue-400',
  }
  return map[props.variant]
})

const trendColor = computed(() => {
  if (!props.trend) return ''
  if (props.trend.startsWith('-') || props.trend.includes('Abaixo') || props.trend.includes('Acelerar')) {
    return 'text-error'
  }
  return 'text-success'
})
</script>
