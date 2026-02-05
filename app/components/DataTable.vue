<template>
  <div
    :id="id"
    class="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl shadow-sm overflow-hidden"
  >
    <div
      v-if="title"
      class="px-6 py-4 border-b border-border-light dark:border-border-dark bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center"
    >
      <h3 class="font-semibold text-slate-900 dark:text-white">{{ title }}</h3>
      <slot name="header-action" />
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-sm text-left text-slate-500 dark:text-slate-400">
        <thead class="text-xs text-slate-700 uppercase bg-slate-100 dark:bg-slate-700 dark:text-slate-300">
          <tr>
            <th
              v-for="col in columns"
              :key="col.key"
              class="px-6 py-3"
              :class="col.align === 'right' ? 'text-right' : ''"
              scope="col"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, index) in rows"
            :key="index"
            :class="[
              'border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50',
              zebra && index % 2 === 1
                ? 'bg-slate-50 dark:bg-slate-800/50'
                : 'bg-white dark:bg-slate-800',
            ]"
          >
            <td
              v-for="col in columns"
              :key="col.key"
              class="px-6 py-4"
              :class="[
                col.align === 'right' ? 'text-right' : '',
                col.bold ? 'font-medium text-slate-900 dark:text-white' : '',
              ]"
            >
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                {{ row[col.key] }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string
  label: string
  align?: 'left' | 'right'
  bold?: boolean
}

interface Props {
  id?: string
  title?: string
  columns: Column[]
  rows: Record<string, unknown>[]
  zebra?: boolean
}

withDefaults(defineProps<Props>(), {
  id: undefined,
  title: undefined,
  zebra: true,
})
</script>
