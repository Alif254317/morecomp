<template>
  <div :id="id" class="relative">
    <select
      :value="modelValue"
      class="appearance-none w-full pl-4 pr-10 py-2 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
      <ChevronDownIcon class="w-[18px] h-[18px]" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronDownIcon } from '@heroicons/vue/24/outline'

interface SelectOption {
  label: string
  value: string
}

interface Props {
  id?: string
  modelValue?: string
  options: SelectOption[]
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  modelValue: '',
})

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
