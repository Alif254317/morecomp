<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
    <SectionHeader
      title="Ranking da Equipe"
      :icon="TrophyIcon"
    />

    <div class="mt-4 overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b border-slate-200 dark:border-slate-700">
            <th class="text-left py-3 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
              #
            </th>
            <th class="text-left py-3 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
              Vendedor
            </th>
            <th class="text-right py-3 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
              Total
            </th>
            <th class="text-right py-3 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">
              Produtos
            </th>
            <th class="text-right py-3 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider hidden md:table-cell">
              Acessórios
            </th>
            <th class="text-right py-3 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider hidden lg:table-cell">
              Taxa Acs.
            </th>
            <th class="text-right py-3 px-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
              Part. %
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="vendedor in ranking"
            :key="vendedor.id"
            class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
          >
            <!-- Posição -->
            <td class="py-3 px-2">
              <div
                class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                :class="getPosicaoClasses(vendedor.posicao)"
              >
                {{ vendedor.posicao }}º
              </div>
            </td>

            <!-- Nome -->
            <td class="py-3 px-2">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span class="text-sm font-medium text-primary">
                    {{ getIniciais(vendedor.nome) }}
                  </span>
                </div>
                <div>
                  <p class="font-medium text-slate-900 dark:text-white">
                    {{ vendedor.nome }}
                  </p>
                  <p class="text-xs text-slate-500">
                    {{ vendedor.qtdVendas }} vendas
                  </p>
                </div>
              </div>
            </td>

            <!-- Total -->
            <td class="py-3 px-2 text-right">
              <span class="font-semibold text-slate-900 dark:text-white">
                {{ formatarValor(vendedor.totalVendas) }}
              </span>
            </td>

            <!-- Produtos -->
            <td class="py-3 px-2 text-right hidden md:table-cell">
              <span class="text-slate-600 dark:text-slate-300">
                {{ formatarValor(vendedor.produtos) }}
              </span>
            </td>

            <!-- Acessórios -->
            <td class="py-3 px-2 text-right hidden md:table-cell">
              <span class="text-slate-600 dark:text-slate-300">
                {{ formatarValor(vendedor.acessorios) }}
              </span>
            </td>

            <!-- Taxa Acessórios -->
            <td class="py-3 px-2 text-right hidden lg:table-cell">
              <BaseBadge :variant="getTaxaVariant(vendedor.taxaAcessorios)">
                {{ formatarPercent(vendedor.taxaAcessorios) }}
              </BaseBadge>
            </td>

            <!-- Participação -->
            <td class="py-3 px-2 text-right">
              <div class="flex items-center justify-end gap-2">
                <div class="w-16 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    class="h-full bg-primary rounded-full"
                    :style="{ width: `${vendedor.participacao}%` }"
                  />
                </div>
                <span class="text-sm font-medium text-slate-600 dark:text-slate-300 w-12 text-right">
                  {{ formatarPercent(vendedor.participacao) }}
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Legenda -->
    <div class="mt-4 flex items-center gap-4 text-xs text-slate-500">
      <div class="flex items-center gap-1">
        <div class="w-3 h-3 rounded-full bg-yellow-500" />
        <span>1º Lugar</span>
      </div>
      <div class="flex items-center gap-1">
        <div class="w-3 h-3 rounded-full bg-slate-400" />
        <span>2º Lugar</span>
      </div>
      <div class="flex items-center gap-1">
        <div class="w-3 h-3 rounded-full bg-amber-600" />
        <span>3º Lugar</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { TrophyIcon } from '@heroicons/vue/24/outline'
import SectionHeader from '~/components/SectionHeader.vue'
import BaseBadge from '~/components/BaseBadge.vue'
import type { VendedorRanking } from '~/types/gestor'

interface Props {
  ranking: VendedorRanking[]
  formatarValor: (valor: number) => string
  formatarPercent: (valor: number) => string
}

defineProps<Props>()

const getPosicaoClasses = (posicao: number) => {
  switch (posicao) {
    case 1:
      return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
    case 2:
      return 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
    case 3:
      return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
    default:
      return 'bg-slate-50 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
  }
}

const getTaxaVariant = (taxa: number): 'success' | 'warning' | 'error' => {
  if (taxa >= 30) return 'success'
  if (taxa >= 15) return 'warning'
  return 'error'
}

const getIniciais = (nome: string) => {
  return nome
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase()
}
</script>
