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
      <template v-for="section in filteredSections" :key="section.title">
        <p class="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 mt-4 first:mt-2">
          {{ section.title }}
        </p>
        <NuxtLink
          v-for="item in section.items"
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
      </template>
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
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useState } from '#imports'
import {
  HomeIcon,
  UserIcon,
  FlagIcon,
  ChartBarIcon,
  CalendarDaysIcon,
  TrophyIcon,
  UsersIcon,
  Cog6ToothIcon,
  ArrowLeftStartOnRectangleIcon,
} from '@heroicons/vue/24/outline'
import type { Component } from 'vue'
import { useAuth } from '~/composables/useAuth'

interface NavItem {
  label: string
  to: string
  icon: Component
  roles: string[]
}

interface NavSection {
  title: string
  items: NavItem[]
}

const route = useRoute()
const { logout } = useAuth()
const userRole = useState<string>('userRole', () => 'vendedor')

const sections: NavSection[] = [
  {
    title: 'Principal',
    items: [
      { label: 'Dashboard', to: '/gestor', icon: HomeIcon, roles: ['gestor', 'admin'] },
      { label: 'Meu Dashboard', to: '/vendedor', icon: UserIcon, roles: ['vendedor', 'gestor', 'admin'] },
    ]
  },
  {
    title: 'Análises',
    items: [
      { label: 'Histórico 12M', to: '/gestor/historico', icon: CalendarDaysIcon, roles: ['gestor', 'admin'] },
      { label: 'Ranking', to: '/gestor/ranking', icon: TrophyIcon, roles: ['gestor', 'admin'] },
    ]
  },
  {
    title: 'Gestão',
    items: [
      { label: 'Metas', to: '/gestor/metas', icon: FlagIcon, roles: ['gestor', 'admin'] },
      { label: 'Equipe', to: '/gestor/equipe', icon: UsersIcon, roles: ['gestor', 'admin'] },
      { label: 'Configurações', to: '/configuracoes', icon: Cog6ToothIcon, roles: ['gestor', 'admin'] },
    ]
  }
]

const filteredSections = computed(() => {
  return sections
    .map(section => ({
      ...section,
      items: section.items.filter(item => item.roles.includes(userRole.value))
    }))
    .filter(section => section.items.length > 0)
})

function isActive(to: string): boolean {
  if (to === '/gestor' && route.path === '/gestor') return true
  if (to !== '/gestor' && route.path.startsWith(to)) return true
  return route.path === to
}

async function handleLogout() {
  await logout()
}
</script>
