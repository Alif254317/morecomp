<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold text-slate-900 dark:text-white">
        Histórico 12 Meses
      </h1>
      <p class="text-slate-500 mt-1">
        Sua performance acumulada
      </p>
    </div>

    <!-- Loading -->
    <div v-if="loading && !historico" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>

    <!-- Conteúdo -->
    <template v-else-if="historico">
      <!-- KPIs do histórico -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total 12M"
          :value="formatarValor(historico.total12m)"
          :subtitle="`${historico.evolucao.filter(e => e.total > 0).length} meses com vendas`"
          :icon="CurrencyDollarIcon"
          variant="blue"
        />
        <KpiCard
          title="Média Mensal"
          :value="formatarValor(historico.mediaMensal)"
          :icon="ChartBarIcon"
          variant="orange"
        />
        <KpiCard
          title="Média Diária"
          :value="formatarValor(historico.mediaDiaria)"
          subtitle="~22 dias úteis/mês"
          :icon="CalendarIcon"
          variant="blue"
        />
        <KpiCard
          title="Variabilidade"
          :value="formatarPercent(historico.variabilidade)"
          :subtitle="historico.variabilidade < 30 ? 'Estável' : 'Variável'"
          :icon="ArrowsRightLeftIcon"
          :variant="historico.variabilidade < 30 ? 'blue' : 'yellow'"
        />
      </div>

      <!-- Segunda linha de KPIs -->
      <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
          <div class="flex items-center gap-2 text-yellow-500 mb-2">
            <TrophyIcon class="w-5 h-5" />
            <span class="text-xs text-slate-500">Melhor Mês</span>
          </div>
          <p class="text-lg font-bold text-slate-900 dark:text-white">
            {{ historico.melhorMes.mes }}
          </p>
          <p class="text-sm text-slate-500">
            {{ formatarValor(historico.melhorMes.valor) }}
          </p>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
          <div class="flex items-center gap-2 text-slate-400 mb-2">
            <ArrowDownIcon class="w-5 h-5" />
            <span class="text-xs text-slate-500">Menor Mês</span>
          </div>
          <p class="text-lg font-bold text-slate-900 dark:text-white">
            {{ historico.menorMes.mes }}
          </p>
          <p class="text-sm text-slate-500">
            {{ formatarValor(historico.menorMes.valor) }}
          </p>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
          <p class="text-xs text-slate-500 mb-2">Meses em Alta</p>
          <p class="text-2xl font-bold text-success">
            {{ historico.mesesEmAlta }}
          </p>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
          <p class="text-xs text-slate-500 mb-2">Projeção 3M</p>
          <p class="text-2xl font-bold text-primary">
            {{ formatarValor(historico.projecao3m) }}
          </p>
        </div>

        <div class="bg-white dark:bg-surface-dark rounded-xl p-4 shadow-soft">
          <p class="text-xs text-slate-500 mb-2">Crescimento</p>
          <p
            class="text-2xl font-bold"
            :class="historico.crescimentoComposto >= 0 ? 'text-success' : 'text-error'"
          >
            {{ historico.crescimentoComposto >= 0 ? '+' : '' }}{{ formatarPercent(historico.crescimentoComposto) }}
          </p>
        </div>
      </div>

      <!-- Gráfico de evolução -->
      <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
        <SectionHeader
          title="Tendência 12 Meses"
          :icon="ChartBarIcon"
        />

        <div class="h-64 mt-6">
          <div class="flex items-end justify-between h-full gap-1">
            <div
              v-for="(item, index) in historico.evolucao"
              :key="index"
              class="flex-1 flex flex-col items-center"
            >
              <div
                class="w-full bg-primary/80 hover:bg-primary rounded-t transition-all relative group"
                :style="{ height: `${getBarHeight(item.total)}%`, minHeight: item.total > 0 ? '4px' : '0' }"
              >
                <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  <div class="bg-slate-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                    {{ formatarValor(item.total) }}
                  </div>
                </div>
              </div>
              <span class="text-xs text-slate-500 mt-2 truncate w-full text-center">
                {{ item.mesFormatado }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import {
  CurrencyDollarIcon,
  ChartBarIcon,
  CalendarIcon,
  ArrowsRightLeftIcon,
  TrophyIcon,
  ArrowDownIcon
} from '@heroicons/vue/24/outline'
import KpiCard from '~/components/KpiCard.vue'
import SectionHeader from '~/components/SectionHeader.vue'
import { useVendedorDashboard } from '~/composables/useVendedorDashboard'

definePageMeta({
  layout: 'default',
  middleware: ['role']
})

const {
  historico,
  loading,
  carregarHistorico,
  formatarValor,
  formatarPercent
} = useVendedorDashboard()

onMounted(() => {
  carregarHistorico()
})

const maxValor = computed(() =>
  Math.max(...(historico.value?.evolucao.map(e => e.total) || [1]), 1)
)

const getBarHeight = (valor: number) => {
  return (valor / maxValor.value) * 90
}
</script>
