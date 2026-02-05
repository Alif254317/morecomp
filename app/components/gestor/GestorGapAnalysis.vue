<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
    <SectionHeader
      title="Análise de Gap"
      :icon="ChartBarSquareIcon"
    />

    <!-- Barra de Progresso Principal -->
    <div class="mt-6">
      <div class="flex justify-between text-sm mb-2">
        <span class="text-slate-500">Progresso Atual</span>
        <span class="font-semibold" :class="gap.acimaMeta ? 'text-success' : 'text-error'">
          {{ formatarPercent(gap.progressoAtual) }}
        </span>
      </div>

      <div class="relative h-4 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <!-- Marcador de onde deveria estar -->
        <div
          class="absolute top-0 bottom-0 w-0.5 bg-slate-400 z-10"
          :style="{ left: `${Math.min(gap.progressoAtual > 0 ? (gap.ondeDeveria / metaAtual) * 100 : 0, 100)}%` }"
        />

        <!-- Barra de progresso -->
        <div
          class="h-full rounded-full transition-all duration-500"
          :class="gap.acimaMeta ? 'bg-success' : 'bg-warning'"
          :style="{ width: `${Math.min(gap.progressoAtual, 100)}%` }"
        />
      </div>
    </div>

    <!-- Cards de métricas -->
    <div class="grid grid-cols-3 gap-4 mt-6">
      <div class="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
        <p class="text-xs text-slate-500 mb-1">Onde Deveria Estar</p>
        <p class="text-lg font-bold text-slate-700 dark:text-slate-200">
          {{ formatarValor(gap.ondeDeveria) }}
        </p>
      </div>

      <div class="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
        <p class="text-xs text-slate-500 mb-1">Onde Está</p>
        <p class="text-lg font-bold text-slate-700 dark:text-slate-200">
          {{ formatarValor(gap.ondeEsta) }}
        </p>
      </div>

      <div
        class="text-center p-4 rounded-lg"
        :class="gap.acimaMeta ? 'bg-success/10' : 'bg-error/10'"
      >
        <p class="text-xs text-slate-500 mb-1">Gap</p>
        <p
          class="text-lg font-bold"
          :class="gap.acimaMeta ? 'text-success' : 'text-error'"
        >
          {{ gap.acimaMeta ? '+' : '' }}{{ formatarValor(gap.gap) }}
        </p>
        <p class="text-xs" :class="gap.acimaMeta ? 'text-success' : 'text-error'">
          {{ formatarPercent(Math.abs(gap.gapPercentual)) }} {{ gap.acimaMeta ? 'acima' : 'abaixo' }}
        </p>
      </div>
    </div>

    <!-- Mensagem de status -->
    <div
      class="mt-4 p-3 rounded-lg text-sm flex items-center gap-2"
      :class="gap.acimaMeta ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'"
    >
      <component
        :is="gap.acimaMeta ? ArrowTrendingUpIcon : ArrowTrendingDownIcon"
        class="w-5 h-5"
      />
      <span>
        Equipe está {{ formatarPercent(Math.abs(gap.gapPercentual)) }}
        {{ gap.acimaMeta ? 'acima' : 'abaixo' }} do ritmo ideal!
      </span>
    </div>

    <!-- Info de dias -->
    <div class="mt-4 flex justify-between text-xs text-slate-500">
      <span>{{ gap.diasRestantes }} dias restantes no mês</span>
      <span>{{ gap.diasUteis }} dias úteis no mês</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  ChartBarSquareIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/vue/24/outline'
import SectionHeader from '~/components/SectionHeader.vue'
import type { GapAnalysis } from '~/types/gestor'

interface Props {
  gap: GapAnalysis
  metaAtual: number
  formatarValor: (valor: number) => string
  formatarPercent: (valor: number) => string
}

defineProps<Props>()
</script>
