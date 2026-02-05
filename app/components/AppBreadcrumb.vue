<template>
  <nav :id="id" aria-label="Breadcrumb" class="flex">
    <ol class="inline-flex items-center space-x-1 md:space-x-3">
      <li v-for="(item, index) in items" :key="index" class="inline-flex items-center">
        <ChevronRightIcon v-if="index > 0" class="w-4 h-4 text-slate-400 mr-1" />
        <component
          :is="item.href ? 'a' : 'span'"
          :href="item.href"
          :class="[
            'text-sm font-medium inline-flex items-center',
            index === items.length - 1
              ? 'text-slate-900 dark:text-white'
              : 'text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-white',
          ]"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
        >
          <component v-if="item.icon" :is="item.icon" class="w-[18px] h-[18px] mr-1 shrink-0" />
          {{ item.label }}
        </component>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { ChevronRightIcon } from '@heroicons/vue/24/outline'

interface BreadcrumbItem {
  label: string
  href?: string
  icon?: Component
}

interface Props {
  id?: string
  items: BreadcrumbItem[]
}

withDefaults(defineProps<Props>(), {
  id: undefined,
})
</script>
