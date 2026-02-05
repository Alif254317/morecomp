<template>
  <button
    :id="id"
    :class="[
      'inline-flex items-center gap-2 font-medium rounded-lg transition-colors cursor-pointer',
      variantClasses,
      sizeClasses,
    ]"
    :disabled="disabled"
  >
    <component v-if="icon" :is="icon" class="w-[18px] h-[18px] shrink-0" />
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'

interface Props {
  id?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  icon?: Component
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  id: undefined,
  variant: 'primary',
  size: 'md',
  icon: undefined,
  disabled: false,
})

const variantClasses = computed(() => {
  const map = {
    primary: 'bg-primary hover:bg-blue-900 text-white shadow-sm',
    secondary: 'bg-white dark:bg-slate-800 border border-border-light dark:border-border-dark text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 shadow-sm',
    ghost: 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700',
  }
  return map[props.variant]
})

const sizeClasses = computed(() => {
  const map = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  }
  return map[props.size]
})
</script>
