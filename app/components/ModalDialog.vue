<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        :id="id"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <div
          class="absolute inset-0 bg-slate-900/50 dark:bg-black/60 backdrop-blur-sm"
          @click="$emit('update:modelValue', false)"
        />
        <div class="relative bg-white dark:bg-surface-dark w-full max-w-md rounded-lg shadow-2xl overflow-hidden border border-border-light dark:border-border-dark">
          <div class="px-6 py-4 border-b border-border-light dark:border-border-dark flex justify-between items-center">
            <h3 class="font-bold text-slate-900 dark:text-white">{{ title }}</h3>
            <button
              class="text-slate-400 hover:text-slate-600 cursor-pointer"
              @click="$emit('update:modelValue', false)"
            >
              <XMarkIcon class="w-5 h-5" />
            </button>
          </div>
          <div class="p-6">
            <slot />
          </div>
          <div
            v-if="$slots.footer"
            class="px-6 py-4 border-t border-border-light dark:border-border-dark flex justify-end gap-3"
          >
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { XMarkIcon } from '@heroicons/vue/24/outline'

interface Props {
  id?: string
  modelValue: boolean
  title: string
}

withDefaults(defineProps<Props>(), {
  id: undefined,
})

defineEmits<{
  'update:modelValue': [value: boolean]
}>()
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
