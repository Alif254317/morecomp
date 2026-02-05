<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
    <SectionHeader
      title="Equipe"
      :icon="UsersIcon"
    />

    <div class="grid grid-cols-2 gap-4 mt-4">
      <!-- Meta da equipe -->
      <div class="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
        <p class="text-xs text-slate-500 mb-1">Meta Ativa</p>
        <p class="text-lg font-bold text-primary">
          {{ formatarValor(metaEquipe) }}
        </p>
      </div>

      <!-- Total da equipe -->
      <div class="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
        <p class="text-xs text-slate-500 mb-1">Vendas Equipe</p>
        <p class="text-lg font-bold text-slate-900 dark:text-white">
          {{ formatarValor(totalEquipe) }}
        </p>
      </div>
    </div>

    <!-- Barra de progresso da equipe -->
    <div class="mt-4">
      <div class="flex justify-between text-xs mb-2">
        <span class="text-slate-500">Meta Geral</span>
        <span class="font-medium" :class="atingimentoEquipe >= 100 ? 'text-success' : 'text-primary'">
          {{ formatarPercent(atingimentoEquipe) }}
        </span>
      </div>

      <div class="relative h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <!-- Barras de níveis -->
        <div class="absolute inset-y-0 left-1/4 w-px bg-slate-300 dark:bg-slate-600" />
        <div class="absolute inset-y-0 left-1/2 w-px bg-slate-300 dark:bg-slate-600" />
        <div class="absolute inset-y-0 left-3/4 w-px bg-slate-300 dark:bg-slate-600" />

        <!-- Progresso -->
        <div
          class="h-full rounded-full transition-all duration-500"
          :class="atingimentoEquipe >= 100 ? 'bg-success' : 'bg-primary'"
          :style="{ width: `${Math.min(atingimentoEquipe, 100)}%` }"
        />
      </div>

      <!-- Labels de níveis -->
      <div class="flex justify-between text-xs text-slate-400 mt-1">
        <span>META 1</span>
        <span>META 2</span>
        <span>META 3</span>
        <span>SUPER</span>
      </div>
    </div>

    <!-- Mensagem -->
    <p class="mt-4 text-xs text-slate-500 text-center">
      Faltam <span class="font-semibold text-primary">{{ formatarValor(faltaParaMeta) }}</span> para a equipe atingir a meta
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { UsersIcon } from '@heroicons/vue/24/outline'
import SectionHeader from '~/components/SectionHeader.vue'

interface Props {
  metaEquipe: number
  totalEquipe: number
  formatarValor: (valor: number) => string
  formatarPercent: (valor: number) => string
}

const props = defineProps<Props>()

const atingimentoEquipe = computed(() =>
  props.metaEquipe > 0 ? (props.totalEquipe / props.metaEquipe) * 100 : 0
)

const faltaParaMeta = computed(() =>
  Math.max(props.metaEquipe - props.totalEquipe, 0)
)
</script>
