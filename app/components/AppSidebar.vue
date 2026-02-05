<template>
  <aside id="app-sidebar" class="w-64 fixed inset-y-0 left-0 bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark flex flex-col z-10">

    <!-- Header -->
    <div class="p-6 border-b border-border-light dark:border-border-dark flex items-center gap-3">
      <div class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">
        M
      </div>
      <div>
        <h1 class="font-bold text-sm tracking-tight text-slate-900 dark:text-white">Painel do Gestor</h1>
        <p class="text-xs text-slate-500 dark:text-slate-400">MORE Ecossistema</p>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto p-4 space-y-1">
      <p class="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 mt-2">Principal</p>
      <NuxtLink
        v-for="item in mainNav"
        :key="item.to"
        :to="item.to"
        :class="[
          'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors',
          isActive(item.to)
            ? 'bg-blue-50 text-primary dark:bg-primary/20 dark:text-blue-300'
            : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/50',
        ]"
      >
        <component :is="item.icon" class="w-5 h-5 shrink-0" />
        {{ item.label }}
      </NuxtLink>

      <p class="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 mt-6">Gestão</p>
      <NuxtLink
        v-for="item in managementNav"
        :key="item.to"
        :to="item.to"
        :class="[
          'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors',
          isActive(item.to)
            ? 'bg-blue-50 text-primary dark:bg-primary/20 dark:text-blue-300'
            : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700/50',
        ]"
      >
        <component :is="item.icon" class="w-5 h-5 shrink-0" />
        {{ item.label }}
      </NuxtLink>
    </nav>

    <!-- Footer -->
    <div class="p-4 border-t border-border-light dark:border-border-dark">
      <button
        class="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-md transition-colors cursor-pointer"
        @click="handleLogout"
      >
        <ArrowLeftStartOnRectangleIcon class="w-5 h-5 shrink-0" />
        Sair
      </button>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import {
  HomeIcon,
  FlagIcon,
  ChartBarIcon,
  UserGroupIcon,
  Cog6ToothIcon,
  ArrowLeftStartOnRectangleIcon,
} from '@heroicons/vue/24/outline'
import { useAuth } from '~/composables/useAuth'

const route = useRoute()
const { logout } = useAuth()

const mainNav = [
  { label: 'Dashboard', to: '/', icon: HomeIcon },
  { label: 'Metas', to: '/metas', icon: FlagIcon },
  { label: 'Análises', to: '/analises', icon: ChartBarIcon },
]

const managementNav = [
  { label: 'Equipe', to: '/equipe', icon: UserGroupIcon },
  { label: 'Configurações', to: '/configuracoes', icon: Cog6ToothIcon },
]

function isActive(to: string): boolean {
  return route.path === to
}

async function handleLogout() {
  await logout()
}
</script>
