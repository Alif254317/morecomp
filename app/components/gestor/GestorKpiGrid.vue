<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <!-- Total de Vendedores -->
    <KpiCard
      title="Total de Vendedores"
      :value="String(dados.qtdVendedores)"
      :subtitle="`${dados.vendedoresAtivos} vendedores ativos`"
      :icon="UsersIcon"
      variant="blue"
    />

    <!-- Meta Geral do Mês -->
    <KpiCard
      title="Meta Geral do Mês"
      :value="formatarValor(dados.metaAtual)"
      subtitle="Meta da equipe"
      :icon="FlagIcon"
      variant="orange"
    />

    <!-- Performance da Equipe -->
    <KpiCard
      title="Performance da Equipe"
      :value="formatarPercent(dados.atingimentoMeta)"
      subtitle="Atingimento da meta"
      :icon="ChartBarIcon"
      :variant="dados.atingimentoMeta >= 100 ? 'blue' : 'red'"
      :trend="trendPerformance"
      :trend-icon="dados.atingimentoMeta >= 100 ? ArrowUpIcon : ArrowDownIcon"
    />

    <!-- Vendas Totais -->
    <KpiCard
      title="Vendas Totais"
      :value="formatarValor(dados.totalVendas)"
      :subtitle="`${dados.qtdVendas} vendas realizadas`"
      :icon="CurrencyDollarIcon"
      variant="blue"
    />
  </div>

  <!-- Segunda linha de KPIs -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
    <!-- Vendas de Produtos -->
    <KpiCard
      title="Vendas de Produtos"
      :value="formatarValor(dados.totalProdutos)"
      subtitle="Total de produtos"
      :icon="DevicePhoneMobileIcon"
      variant="blue"
    />

    <!-- Vendas de Acessórios -->
    <KpiCard
      title="Vendas de Acessórios"
      :value="formatarValor(dados.totalAcessorios)"
      subtitle="Total de acessórios"
      :icon="WrenchScrewdriverIcon"
      variant="yellow"
    />

    <!-- Ticket Médio -->
    <KpiCard
      title="Ticket Médio"
      :value="formatarValor(dados.ticketMedio)"
      :subtitle="`Taxa acessórios: ${formatarPercent(dados.taxaAcessorios)}`"
      :icon="ReceiptPercentIcon"
      variant="blue"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  UsersIcon,
  FlagIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  DevicePhoneMobileIcon,
  WrenchScrewdriverIcon,
  ReceiptPercentIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/vue/24/outline'
import KpiCard from '~/components/KpiCard.vue'
import type { DashboardGestorData } from '~/types/gestor'

interface Props {
  dados: DashboardGestorData
  formatarValor: (valor: number) => string
  formatarPercent: (valor: number) => string
}

const props = defineProps<Props>()

const trendPerformance = computed(() => {
  const diff = props.dados.atingimentoMeta - 100
  return diff >= 0 ? `+${diff.toFixed(1)}%` : `${diff.toFixed(1)}%`
})
</script>
