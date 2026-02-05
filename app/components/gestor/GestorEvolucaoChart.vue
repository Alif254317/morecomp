<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
    <div class="flex items-center justify-between mb-6">
      <SectionHeader
        title="Evolução Mensal"
        :icon="ChartBarIcon"
      />

      <div class="flex items-center gap-4 text-xs">
        <div class="flex items-center gap-1">
          <div class="w-3 h-3 rounded-full bg-primary" />
          <span class="text-slate-500">Total</span>
        </div>
        <div class="flex items-center gap-1">
          <div class="w-3 h-3 rounded-full bg-secondary" />
          <span class="text-slate-500">Média Móvel 3M</span>
        </div>
      </div>
    </div>

    <!-- Gráfico de barras + linha -->
    <div class="relative h-64">
      <!-- Barras -->
      <div class="absolute inset-0 flex items-end justify-between gap-1 px-2">
        <div
          v-for="item in evolucao"
          :key="item.mes"
          class="flex-1 flex flex-col items-center"
        >
          <!-- Barra -->
          <div
            class="w-full bg-primary/80 hover:bg-primary rounded-t transition-all cursor-pointer relative group"
            :style="{ height: `${getBarHeight(item.total)}%` }"
          >
            <!-- Tooltip -->
            <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div class="bg-slate-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                {{ formatarValor(item.total) }}
              </div>
            </div>
          </div>

          <!-- Label do mês -->
          <span class="text-xs text-slate-500 mt-2 truncate w-full text-center">
            {{ item.mesFormatado }}
          </span>
        </div>
      </div>

      <!-- Linha de média móvel (SVG overlay) -->
      <svg
        class="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polyline
          :points="getMediaMovelPoints()"
          fill="none"
          stroke="currentColor"
          stroke-width="0.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="text-secondary"
        />
        <circle
          v-for="(point, i) in getMediaMovelCoords()"
          :key="i"
          :cx="point.x"
          :cy="point.y"
          r="1"
          class="fill-secondary"
        />
      </svg>
    </div>

    <!-- Totais -->
    <div class="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
      <div class="text-center">
        <p class="text-xs text-slate-500">Total 12M</p>
        <p class="text-lg font-bold text-slate-900 dark:text-white">
          {{ formatarValor(total12m) }}
        </p>
      </div>
      <div class="text-center">
        <p class="text-xs text-slate-500">Média Mensal</p>
        <p class="text-lg font-bold text-slate-900 dark:text-white">
          {{ formatarValor(mediaMensal) }}
        </p>
      </div>
      <div class="text-center">
        <p class="text-xs text-slate-500">Tendência</p>
        <p
          class="text-lg font-bold flex items-center justify-center gap-1"
          :class="tendencia >= 0 ? 'text-success' : 'text-error'"
        >
          <component
            :is="tendencia >= 0 ? ArrowTrendingUpIcon : ArrowTrendingDownIcon"
            class="w-5 h-5"
          />
          {{ tendencia >= 0 ? '+' : '' }}{{ tendencia.toFixed(1) }}%
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/vue/24/outline'
import SectionHeader from '~/components/SectionHeader.vue'
import type { EvolucaoMensal } from '~/types/gestor'

interface Props {
  evolucao: EvolucaoMensal[]
  formatarValor: (valor: number) => string
}

const props = defineProps<Props>()

// Máximo para escala
const maxValor = computed(() =>
  Math.max(...props.evolucao.map(e => e.total), 1)
)

// Altura da barra (0-90%)
const getBarHeight = (valor: number) => {
  return (valor / maxValor.value) * 90
}

// Total 12 meses
const total12m = computed(() =>
  props.evolucao.reduce((acc, e) => acc + e.total, 0)
)

// Média mensal
const mediaMensal = computed(() => {
  const mesesComVenda = props.evolucao.filter(e => e.total > 0).length
  return mesesComVenda > 0 ? total12m.value / mesesComVenda : 0
})

// Tendência (últimos 3 meses vs 3 anteriores)
const tendencia = computed(() => {
  const ultimos3 = props.evolucao.slice(-3).reduce((acc, e) => acc + e.total, 0)
  const anteriores3 = props.evolucao.slice(-6, -3).reduce((acc, e) => acc + e.total, 0)

  if (anteriores3 === 0) return 0
  return ((ultimos3 - anteriores3) / anteriores3) * 100
})

// Média móvel 3 meses
const mediaMovel = computed(() => {
  return props.evolucao.map((_, i, arr) => {
    if (i < 2) return null
    const soma = arr[i].total + arr[i - 1].total + arr[i - 2].total
    return soma / 3
  })
})

// Coordenadas para SVG
const getMediaMovelCoords = () => {
  const coords: { x: number; y: number }[] = []
  const width = 100
  const height = 100
  const padding = 2

  mediaMovel.value.forEach((val, i) => {
    if (val === null) return

    const x = padding + ((i + 0.5) / props.evolucao.length) * (width - padding * 2)
    const y = height - padding - (val / maxValor.value) * (height - padding * 2) * 0.9

    coords.push({ x, y })
  })

  return coords
}

const getMediaMovelPoints = () => {
  return getMediaMovelCoords()
    .map(c => `${c.x},${c.y}`)
    .join(' ')
}
</script>
