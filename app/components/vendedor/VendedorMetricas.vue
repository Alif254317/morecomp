<template>
  <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
    <!-- Próxima Meta -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
      <div class="flex items-center gap-2 mb-2">
        <BaseIcon :icon="FlagIcon" class="w-4 h-4 text-slate-400" />
        <span class="text-xs text-slate-500">Próxima Meta</span>
      </div>
      <p class="text-lg font-bold text-slate-900 dark:text-white">
        {{ metricas.proximaMeta }}
      </p>
      <ChartProgress
        :value="metricas.atingimentoMeta"
        :color="metricas.atingimentoMeta >= 100 ? 'green' : 'blue'"
        class="mt-2"
      />
      <p class="text-xs text-slate-500 mt-1">
        Faltam {{ formatarValor(metricas.faltaParaMeta) }}
      </p>
    </div>

    <!-- Consistência -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
      <div class="flex items-center gap-2 mb-2">
        <BaseIcon :icon="CalendarDaysIcon" class="w-4 h-4 text-slate-400" />
        <span class="text-xs text-slate-500">Consistência</span>
      </div>
      <p class="text-lg font-bold text-slate-900 dark:text-white">
        {{ formatarPercent(metricas.consistencia) }}
      </p>
      <p class="text-xs text-slate-500 mt-1">
        {{ metricas.diasAtivos }} dias ativos
      </p>
    </div>

    <!-- Ticket Médio -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
      <div class="flex items-center gap-2 mb-2">
        <BaseIcon :icon="ReceiptPercentIcon" class="w-4 h-4 text-slate-400" />
        <span class="text-xs text-slate-500">Ticket Médio</span>
      </div>
      <p class="text-lg font-bold text-slate-900 dark:text-white">
        {{ formatarValor(metricas.ticketMedio) }}
      </p>
      <p
        class="text-xs mt-1"
        :class="metricas.vsEquipe >= 0 ? 'text-success' : 'text-error'"
      >
        {{ metricas.vsEquipe >= 0 ? '+' : '' }}{{ formatarPercent(metricas.vsEquipe) }} vs equipe
      </p>
    </div>

    <!-- Participação -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
      <div class="flex items-center gap-2 mb-2">
        <BaseIcon :icon="UsersIcon" class="w-4 h-4 text-slate-400" />
        <span class="text-xs text-slate-500">Participação</span>
      </div>
      <p class="text-lg font-bold text-slate-900 dark:text-white">
        {{ formatarPercent(metricas.participacao) }}
      </p>
      <p class="text-xs text-slate-500 mt-1">
        do total vendido
      </p>
    </div>

    <!-- Streak -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
      <div class="flex items-center gap-2 mb-2">
        <BaseIcon :icon="FireIcon" class="w-4 h-4 text-orange-500" />
        <span class="text-xs text-slate-500">Streak</span>
      </div>
      <p class="text-lg font-bold text-slate-900 dark:text-white">
        {{ metricas.streak }} dias
      </p>
      <p class="text-xs text-slate-500 mt-1">
        Recorde: {{ formatarValor(metricas.recorde) }}
      </p>
    </div>
  </div>

  <!-- Segunda linha -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
    <!-- Acessório/Produto -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft text-center">
      <p class="text-2xl font-bold text-primary">
        {{ metricas.acessorioPorProduto.toFixed(2) }}
      </p>
      <p class="text-xs text-slate-500">Acess./Produto</p>
    </div>

    <!-- Melhor Dia -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft text-center">
      <p class="text-2xl font-bold text-primary capitalize">
        {{ metricas.melhorDia }}
      </p>
      <p class="text-xs text-slate-500">Melhor Dia</p>
    </div>

    <!-- Dias no Mês -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft text-center">
      <p class="text-2xl font-bold text-slate-700 dark:text-slate-200">
        {{ metricas.diasAtivos }}/{{ metricas.diasNoMes }}
      </p>
      <p class="text-xs text-slate-500">Dias Ativos</p>
    </div>

    <!-- Crescimento -->
    <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft text-center">
      <p
        class="text-2xl font-bold"
        :class="metricas.crescimento >= 0 ? 'text-success' : 'text-error'"
      >
        {{ metricas.crescimento >= 0 ? '+' : '' }}{{ formatarPercent(metricas.crescimento) }}
      </p>
      <p class="text-xs text-slate-500">Crescimento</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  FlagIcon,
  CalendarDaysIcon,
  ReceiptPercentIcon,
  UsersIcon,
  FireIcon
} from '@heroicons/vue/24/outline'
import BaseIcon from '~/components/BaseIcon.vue'
import ChartProgress from '~/components/ChartProgress.vue'
import type { MetricasPessoais } from '~/types/vendedor'

interface Props {
  metricas: MetricasPessoais
  formatarValor: (valor: number) => string
  formatarPercent: (valor: number) => string
}

defineProps<Props>()
</script>
