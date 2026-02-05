<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
    <div class="flex items-center justify-between mb-4">
      <SectionHeader
        title="Mini-Ranking"
        :icon="TrophyIcon"
      />
      <span class="text-xs text-slate-500">Competitivo</span>
    </div>

    <div class="space-y-2">
      <div
        v-for="vendedor in ranking"
        :key="vendedor.id"
        class="flex items-center gap-3 p-3 rounded-lg transition-all"
        :class="vendedor.isCurrentUser
          ? 'bg-primary/10 border-2 border-primary'
          : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'"
      >
        <!-- Posição -->
        <div
          class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
          :class="getPosicaoClasses(vendedor.posicao, vendedor.isCurrentUser)"
        >
          {{ vendedor.posicao }}º
        </div>

        <!-- Info -->
        <div class="flex-1 min-w-0">
          <p
            class="font-medium truncate"
            :class="vendedor.isCurrentUser ? 'text-primary' : 'text-slate-900 dark:text-white'"
          >
            {{ vendedor.isCurrentUser ? 'Você' : vendedor.nome }}
          </p>
          <p class="text-sm text-slate-500">
            {{ formatarValor(vendedor.totalVendas) }}
          </p>
        </div>

        <!-- Diferença -->
        <div
          v-if="!vendedor.isCurrentUser"
          class="text-right"
        >
          <p
            class="text-sm font-medium"
            :class="getDiferencaClasses(vendedor)"
          >
            {{ getDiferencaTexto(vendedor) }}
          </p>
          <p class="text-xs text-slate-400">
            {{ vendedor.posicao < rankingVoce ? 'acima de você' : 'sua vantagem' }}
          </p>
        </div>
      </div>
    </div>

    <!-- Call to action -->
    <div
      v-if="vendedorAcima"
      class="mt-4 p-3 bg-primary/5 rounded-lg text-center"
    >
      <p class="text-sm text-slate-600 dark:text-slate-300">
        Faltam <span class="font-bold text-primary">{{ formatarValor(vendedorAcima.diferenca) }}</span>
        para alcançar {{ vendedorAcima.nome }}!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { TrophyIcon } from '@heroicons/vue/24/outline'
import SectionHeader from '~/components/SectionHeader.vue'
import type { MiniRankingItem } from '~/types/vendedor'

interface Props {
  ranking: MiniRankingItem[]
  formatarValor: (valor: number) => string
}

const props = defineProps<Props>()

const rankingVoce = computed(() =>
  props.ranking.find(r => r.isCurrentUser)?.posicao || 0
)

const vendedorAcima = computed(() =>
  props.ranking.find(r => !r.isCurrentUser && r.posicao < rankingVoce.value)
)

const getPosicaoClasses = (posicao: number, isCurrentUser: boolean) => {
  if (isCurrentUser) return 'bg-primary text-white'

  switch (posicao) {
    case 1: return 'bg-yellow-100 text-yellow-700'
    case 2: return 'bg-slate-200 text-slate-700'
    case 3: return 'bg-amber-100 text-amber-700'
    default: return 'bg-slate-100 text-slate-500'
  }
}

const getDiferencaClasses = (vendedor: MiniRankingItem) => {
  if (vendedor.posicao < rankingVoce.value) {
    return 'text-error' // Acima de você
  }
  return 'text-success' // Abaixo de você
}

const getDiferencaTexto = (vendedor: MiniRankingItem) => {
  const prefix = vendedor.posicao < rankingVoce.value ? '+' : '+'
  return `${prefix}${props.formatarValor(vendedor.diferenca)}`
}
</script>
