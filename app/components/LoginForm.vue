<template>
  <form id="login-form" class="w-full max-w-sm space-y-6" @submit.prevent="handleLogin">
    <div class="space-y-1">
      <h2 class="text-2xl font-bold text-slate-900 dark:text-white">Entrar</h2>
      <p class="text-sm text-slate-500 dark:text-slate-400">Acesse o painel do gestor</p>
    </div>

    <div v-if="error" class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 text-sm text-error">
      {{ error }}
    </div>

    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <label class="block text-sm font-medium text-slate-700 dark:text-slate-300">E-mail</label>
        <BaseInput
          v-model="email"
          :icon="EnvelopeIcon"
          placeholder="seu@email.com"
          type="email"
        />
      </div>

      <div class="flex flex-col gap-1">
        <label class="block text-sm font-medium text-slate-700 dark:text-slate-300">Senha</label>
        <div class="relative">
          <BaseInput
            v-model="password"
            :icon="LockClosedIcon"
            placeholder="••••••••"
            :type="showPassword ? 'text' : 'password'"
          />
          <button
            type="button"
            class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
            @click="showPassword = !showPassword"
          >
            <EyeSlashIcon v-if="showPassword" class="w-[18px] h-[18px]" />
            <EyeIcon v-else class="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </div>

    <div class="flex justify-end">
      <a href="#" class="text-sm text-primary hover:underline dark:text-blue-400">Esqueceu a senha?</a>
    </div>

    <BaseButton variant="primary" size="lg" class="w-full justify-center" :disabled="loading">
      {{ loading ? 'Entrando...' : 'Entrar' }}
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { EnvelopeIcon, LockClosedIcon, EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline'
import BaseInput from '~/components/BaseInput.vue'
import BaseButton from '~/components/BaseButton.vue'
import { useAuth } from '~/composables/useAuth'

const { login, loading, error } = useAuth()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

async function handleLogin() {
  await login(email.value, password.value)
}
</script>
