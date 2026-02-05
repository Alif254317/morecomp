<template>
  <span
    :id="id"
    :class="[
      'inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium',
      variantClasses,
    ]"
  >
    <slot>{{ label }}</slot>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  id?: string
  variant?: 'success' | 'warning' | 'error' | 'info'
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  id: undefined,
  variant: 'info',
  label: '',
})

const variantClasses = computed(() => {
  const map = {
    success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    info: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
  }
  return map[props.variant]
})
</script>
