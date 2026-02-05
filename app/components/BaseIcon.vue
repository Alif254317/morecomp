<template>
  <component
    :is="icon"
    class="shrink-0"
    :style="{ width: `${size}px`, height: `${size}px` }"
  />
</template>

<script setup lang="ts">
import type { Component } from 'vue'

interface Props {
  icon: Component
  size?: number
}

withDefaults(defineProps<Props>(), {
  size: 20,
})
</script>
