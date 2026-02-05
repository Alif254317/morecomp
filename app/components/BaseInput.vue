<template>
  <div :id="id" class="relative">
    <div v-if="icon" class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
      <component :is="icon" class="w-[18px] h-[18px] text-slate-400" />
    </div>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :class="[
        'block w-full rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow',
        icon ? 'pl-10 pr-3 py-2' : 'px-3 py-2',
      ]"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

interface Props {
  id?: string
  modelValue?: string
  placeholder?: string
  icon?: Component
  type?: string
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  modelValue: '',
  placeholder: '',
  icon: undefined,
  type: 'text',
})

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
