<template>
  <span
    :id="id"
    :class="[
      'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border',
      active
        ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-100 dark:border-blue-900/50'
        : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600',
    ]"
  >
    {{ label }}
    <button class="hover:text-slate-900 dark:hover:text-white cursor-pointer" @click="$emit('remove')">
      <XMarkIcon class="w-[14px] h-[14px]" />
    </button>
  </span>
</template>

<script setup lang="ts">
import { XMarkIcon } from '@heroicons/vue/24/outline'

interface Props {
  id?: string
  label: string
  active?: boolean
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  active: false,
})

defineEmits<{
  remove: []
}>()
</script>
