<template>
  <div id="login-page" class="min-h-screen flex">

    <!-- Left — Form -->
    <div class="flex-1 flex items-center justify-center p-8 bg-background-light dark:bg-background-dark">
      <LoginForm />
    </div>

    <!-- Right — Branding -->
    <div class="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
      <div class="absolute inset-0 bg-gradient-to-br from-primary via-blue-800 to-indigo-900" />
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div class="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
      </div>

      <div class="relative z-10 max-w-md text-white space-y-6">
        <div class="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <ChartBarIcon class="w-7 h-7 text-white" />
        </div>
        <h1 class="text-4xl font-bold leading-tight">
          Gerencie suas metas com clareza e precisão.
        </h1>
        <p class="text-blue-200 text-lg leading-relaxed">
          Acompanhe vendas, analise resultados e tome decisões com dados em tempo real.
        </p>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ChartBarIcon } from '@heroicons/vue/24/outline'
import LoginForm from '~/components/LoginForm.vue'

definePageMeta({ layout: false })
</script>
