<template>
  <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
    <!-- Total Vendido -->
    <KpiCard
      title="Total Vendido"
      :value="formatarValor(kpis.totalVendido)"
      :subtitle="variacaoTexto"
      :icon="CurrencyDollarIcon"
      variant="blue"
      :trend="kpis.variacaoMesAnterior >= 0 ? `+${kpis.variacaoMesAnterior.toFixed(1)}%` : `${kpis.variacaoMesAnterior.toFixed(1)}%`"
      :trend-icon="kpis.variacaoMesAnterior >= 0 ? ArrowUpIcon : ArrowDownIcon"
    />

    <!-- Projeção -->
    <KpiCard
      title="Projeção"
      :value="formatarValor(kpis.projecaoMes)"
      :subtitle="`${kpis.diasRestantes} dias restantes`"
      :icon="ChartBarIcon"
      variant="orange"
    />

    <!-- Produtos -->
    <KpiCard
      title="Produtos"
      :value="formatarValor(kpis.produtos)"
      :subtitle="`${kpis.produtosQtd} unidades`"
      :icon="DevicePhoneMobileIcon"
      variant="blue"
    />

    <!-- Acessórios -->
    <KpiCard
      title="Acessórios"
      :value="formatarValor(kpis.acessorios)"
      :subtitle="`${kpis.acessoriosQtd} unidades`"
      :icon="WrenchScrewdriverIcon"
      variant="yellow"
    />

    <!-- Taxa Acessórios -->
    <KpiCard
      title="Taxa Acessórios"
      :value="formatarPercent(kpis.taxaAcessorios)"
      subtitle="Acessórios / Produtos"
      :icon="PercentBadgeIcon"
      :variant="kpis.taxaAcessorios >= 30 ? 'blue' : kpis.taxaAcessorios >= 15 ? 'yellow' : 'red'"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  CurrencyDollarIcon,
  ChartBarIcon,
  DevicePhoneMobileIcon,
  WrenchScrewdriverIcon,
  PercentBadgeIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/vue/24/outline'
import KpiCard from '~/components/KpiCard.vue'
import type { VendedorKpiPessoal } from '~/types/vendedor'

interface Props {
  kpis: VendedorKpiPessoal
  formatarValor: (valor: number) => string
  formatarPercent: (valor: number) => string
}

const props = defineProps<Props>()

const variacaoTexto = computed(() => {
  const variacao = props.kpis.variacaoMesAnterior
  if (variacao >= 0) return 'vs mês anterior'
  return 'vs mês anterior'
})
</script>
