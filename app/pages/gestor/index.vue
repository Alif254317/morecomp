<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">
          Painel do Gestor
        </h1>
        <p class="text-slate-500 mt-1">
          Acompanhe metas, vendas, análises e ranking da equipe
        </p>
      </div>

      <div class="flex items-center gap-4">
        <PeriodoSelector
          :mes="filtros.mes"
          :ano="filtros.ano"
          @update:mes="(val) => setFiltros({ mes: val })"
          @update:ano="(val) => setFiltros({ ano: val })"
        />

        <BaseButton
          variant="ghost"
          size="sm"
          @click="recarregar"
        >
          <ArrowPathIcon class="w-4 h-4" />
        </BaseButton>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading && !dados" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>

    <!-- Conteúdo -->
    <template v-else-if="dados">
      <!-- KPIs -->
      <GestorKpiGrid
        :dados="dados"
        :formatar-valor="formatarValor"
        :formatar-percent="formatarPercent"
      />

      <!-- Análise de Gap -->
      <GestorGapAnalysis
        :gap="dados.gap"
        :meta-atual="dados.metaAtual"
        :formatar-valor="formatarValor"
        :formatar-percent="formatarPercent"
      />

      <!-- Grid: Evolução + Ranking -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Evolução -->
        <GestorEvolucaoChart
          :evolucao="dados.evolucao"
          :formatar-valor="formatarValor"
        />

        <!-- Ranking -->
        <GestorRankingTable
          :ranking="dados.ranking"
          :formatar-valor="formatarValor"
          :formatar-percent="formatarPercent"
        />
      </div>
    </template>

    <!-- Erro -->
    <div v-else-if="error" class="bg-error/10 text-error p-4 rounded-lg">
      <p class="font-medium">Erro ao carregar dados</p>
      <p class="text-sm mt-1">{{ error }}</p>
      <BaseButton variant="ghost" size="sm" class="mt-2" @click="recarregar">
        Tentar novamente
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { ArrowPathIcon } from '@heroicons/vue/24/outline'
import BaseButton from '~/components/BaseButton.vue'
import PeriodoSelector from '~/components/shared/PeriodoSelector.vue'
import GestorKpiGrid from '~/components/gestor/GestorKpiGrid.vue'
import GestorGapAnalysis from '~/components/gestor/GestorGapAnalysis.vue'
import GestorEvolucaoChart from '~/components/gestor/GestorEvolucaoChart.vue'
import GestorRankingTable from '~/components/gestor/GestorRankingTable.vue'
import { useGestorDashboard } from '~/composables/useGestorDashboard'

definePageMeta({
  layout: 'default',
  middleware: ['role']
})

const {
  dados,
  filtros,
  loading,
  error,
  carregarDashboard,
  setFiltros,
  formatarValor,
  formatarPercent
} = useGestorDashboard()

// Carregar dados iniciais
onMounted(() => {
  carregarDashboard()
})

// Recarregar manual
const recarregar = () => {
  carregarDashboard()
}
</script>
