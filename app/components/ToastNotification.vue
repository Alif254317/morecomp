<template>
  <div
    :id="id"
    :class="[
      'bg-white dark:bg-slate-800 border-l-4 p-4 rounded shadow-sm flex items-start justify-between',
      borderClass,
    ]"
  >
    <div class="flex gap-3">
      <component :is="variantIcon" class="w-5 h-5 shrink-0" :class="iconClass" />
      <div>
        <h4 class="font-semibold text-sm text-slate-900 dark:text-white">{{ title }}</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400">{{ message }}</p>
      </div>
    </div>
    <button class="text-slate-400 hover:text-slate-600 cursor-pointer" @click="$emit('close')">
      <XMarkIcon class="w-[18px] h-[18px]" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { XMarkIcon, CheckCircleIcon, ExclamationTriangleIcon, ExclamationCircleIcon } from '@heroicons/vue/24/outline'

interface Props {
  id?: string
  variant?: 'success' | 'warning' | 'error'
  title: string
  message: string
}

const props = withDefaults(defineProps<Props>(), {
  id: undefined,
  variant: 'success',
})

defineEmits<{
  close: []
}>()

const borderClass = computed(() => {
  const map = {
    success: 'border-success',
    warning: 'border-warning',
    error: 'border-error',
  }
  return map[props.variant]
})

const iconClass = computed(() => {
  const map = {
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error',
  }
  return map[props.variant]
})

const variantIcon = computed(() => {
  const map = {
    success: CheckCircleIcon,
    warning: ExclamationTriangleIcon,
    error: ExclamationCircleIcon,
  }
  return map[props.variant]
})
</script>
