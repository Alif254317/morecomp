<template>
  <div id="confirm-page" class="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
    <div class="text-center space-y-4">
      <div class="w-12 h-12 mx-auto border-4 border-primary border-t-transparent rounded-full animate-spin" />
      <p class="text-sm text-slate-500 dark:text-slate-400">Confirmando autenticação...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { useSupabaseUser } from '#imports'
import { navigateTo } from '#imports'

definePageMeta({ layout: false })

const user = useSupabaseUser()

watch(user, () => {
  if (user.value) {
    navigateTo('/')
  }
}, { immediate: true })
</script>
