<template>
  <div
    :id="id"
    class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm"
  >
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-sm font-semibold text-slate-500">{{ title }}</h3>
      <span
        v-if="badge"
        :class="['text-xs font-bold', badgePositive ? 'text-success' : 'text-error']"
      >
        {{ badge }}
      </span>
    </div>
    <div class="h-20 flex items-end gap-1">
      <div
        v-for="(bar, index) in data"
        :key="index"
        :class="[
          'w-full rounded-t-sm transition-all',
          index === data.length - 1
            ? 'bg-primary'
            : 'bg-blue-100 dark:bg-blue-900/20 hover:bg-primary',
        ]"
        :style="{ height: `${bar}%` }"
      />
    </div>
    <div v-if="startLabel || endLabel" class="mt-2 flex justify-between text-xs text-slate-400">
      <span>{{ startLabel }}</span>
      <span>{{ endLabel }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  id?: string
  title: string
  data: number[]
  badge?: string
  badgePositive?: boolean
  startLabel?: string
  endLabel?: string
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  badge: undefined,
  badgePositive: true,
  startLabel: undefined,
  endLabel: undefined,
})
</script>
