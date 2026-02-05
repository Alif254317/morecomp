<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
    <SectionHeader
      title="Evolução"
      :icon="ChartBarIcon"
    />

    <!-- Tabs -->
    <div class="flex gap-2 mt-4 mb-6">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="px-3 py-1.5 text-sm rounded-lg transition-all"
        :class="activeTab === tab.id
          ? 'bg-primary text-white'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Gráfico Semanal -->
    <div v-if="activeTab === 'semanal'" class="h-48">
      <div class="flex items-end justify-between h-full gap-2">
        <div
          v-for="(item, index) in evolucaoSemanal"
          :key="index"
          class="flex-1 flex flex-col items-center"
        >
          <div
            class="w-full bg-primary/80 hover:bg-primary rounded-t transition-all relative group"
            :style="{ height: `${getBarHeight(item.valor, maxSemanal)}%`, minHeight: item.valor > 0 ? '8px' : '0' }"
          >
            <!-- Tooltip -->
            <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div class="bg-slate-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                {{ formatarValor(item.valor) }}
              </div>
            </div>
          </div>
          <span class="text-xs text-slate-500 mt-2 capitalize">{{ item.dia }}</span>
        </div>
      </div>
    </div>

    <!-- Gráfico Mensal -->
    <div v-else class="h-48">
      <div class="flex items-end justify-between h-full gap-4">
        <div
          v-for="(item, index) in evolucaoMensal"
          :key="index"
          class="flex-1 flex flex-col items-center"
        >
          <div
            class="w-full bg-secondary/80 hover:bg-secondary rounded-t transition-all relative group"
            :style="{ height: `${getBarHeight(item.valor, maxMensal)}%`, minHeight: item.valor > 0 ? '8px' : '0' }"
          >
            <!-- Tooltip -->
            <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div class="bg-slate-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                {{ formatarValor(item.valor) }}
              </div>
            </div>
          </div>
          <span class="text-xs text-slate-500 mt-2 capitalize">{{ item.mes }}</span>
        </div>
      </div>
    </div>

    <!-- Total do período -->
    <div class="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
      <p class="text-sm text-slate-500">
        Total {{ activeTab === 'semanal' ? '7 dias' : '3 meses' }}:
        <span class="font-bold text-slate-900 dark:text-white">
          {{ formatarValor(totalPeriodo) }}
        </span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ChartBarIcon } from '@heroicons/vue/24/outline'
import SectionHeader from '~/components/SectionHeader.vue'

interface Props {
  evolucaoSemanal: { dia: string; valor: number }[]
  evolucaoMensal: { mes: string; valor: number }[]
  formatarValor: (valor: number) => string
}

const props = defineProps<Props>()

const tabs = [
  { id: 'semanal', label: 'Últimos 7 dias' },
  { id: 'mensal', label: '3 meses' }
]

const activeTab = ref('semanal')

const maxSemanal = computed(() =>
  Math.max(...props.evolucaoSemanal.map(e => e.valor), 1)
)

const maxMensal = computed(() =>
  Math.max(...props.evolucaoMensal.map(e => e.valor), 1)
)

const totalPeriodo = computed(() => {
  if (activeTab.value === 'semanal') {
    return props.evolucaoSemanal.reduce((acc, e) => acc + e.valor, 0)
  }
  return props.evolucaoMensal.reduce((acc, e) => acc + e.valor, 0)
})

const getBarHeight = (valor: number, max: number) => {
  return (valor / max) * 90
}
</script>
