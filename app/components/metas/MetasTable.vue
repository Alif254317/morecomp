<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl shadow-soft overflow-hidden">
    <div class="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
      <div>
        <h3 class="font-semibold text-slate-900 dark:text-white">Metas {{ mesFormatado }}</h3>
        <p class="text-sm text-slate-500">{{ metas.length }} níveis configurados</p>
      </div>
      <div class="flex items-center gap-2">
        <BaseButton variant="ghost" size="sm" @click="$emit('copiar-anterior')">
          Copiar Mês Anterior
        </BaseButton>
        <BaseButton variant="primary" size="sm" @click="$emit('nova-meta')">
          Nova Meta
        </BaseButton>
      </div>
    </div>

    <table class="w-full">
      <thead class="bg-slate-50 dark:bg-slate-800">
        <tr>
          <th class="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">Nível</th>
          <th class="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">Tipo</th>
          <th class="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase">Valor</th>
          <th class="text-center py-3 px-4 text-xs font-medium text-slate-500 uppercase">Status</th>
          <th class="text-center py-3 px-4 text-xs font-medium text-slate-500 uppercase">Atingimento</th>
          <th class="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase">Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="meta in metas" :key="meta.id" class="border-b border-slate-100 dark:border-slate-800">
          <td class="py-3 px-4">
            <div class="flex items-center gap-2">
              <span class="text-lg">{{ getNivelIcone(meta.nivel) }}</span>
              <span class="font-medium">{{ getNivelLabel(meta.nivel) }}</span>
            </div>
          </td>
          <td class="py-3 px-4">
            <BaseBadge variant="info">{{ meta.tipo }}</BaseBadge>
          </td>
          <td class="py-3 px-4 text-right font-semibold">
            {{ formatarMoeda(meta.valor) }}
          </td>
          <td class="py-3 px-4 text-center">
            <BaseBadge :variant="meta.ativo ? 'success' : 'warning'">
              {{ meta.ativo ? 'Ativo' : 'Inativo' }}
            </BaseBadge>
          </td>
          <td class="py-3 px-4">
            <div class="flex items-center justify-center gap-2">
              <ChartProgress :value="getAtingimento(meta)" color="blue" class="w-20" />
              <span class="text-sm">{{ getAtingimento(meta).toFixed(0) }}%</span>
            </div>
          </td>
          <td class="py-3 px-4 text-right">
            <BaseButton variant="ghost" size="sm" @click="$emit('editar', meta)">Editar</BaseButton>
            <BaseButton variant="ghost" size="sm" class="text-error" @click="$emit('deletar', meta)">Excluir</BaseButton>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '~/components/BaseButton.vue'
import BaseBadge from '~/components/BaseBadge.vue'
import ChartProgress from '~/components/ChartProgress.vue'
import type { MetaMensal, NivelMeta } from '~/types/metas'
import { NIVEIS_META } from '~/types/metas'

interface Props {
  metas: MetaMensal[]
  ano: number
  mes: number
  totalVendas?: number
}

const props = withDefaults(defineProps<Props>(), { totalVendas: 0 })
defineEmits<{ 'nova-meta': [], 'editar': [MetaMensal], 'deletar': [MetaMensal], 'copiar-anterior': [] }>()

const mesFormatado = computed(() => new Date(props.ano, props.mes - 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }))
const getNivelLabel = (nivel: NivelMeta) => NIVEIS_META.find(n => n.id === nivel)?.label || nivel
const getNivelIcone = (nivel: NivelMeta) => ({ META_1: '🥉', META_2: '🥈', META_3: '🥇', SUPER_META: '🏆' }[nivel] || '🎯')
const getAtingimento = (meta: MetaMensal) => props.totalVendas && meta.valor ? Math.min((props.totalVendas / meta.valor) * 100, 100) : 0
const formatarMoeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
</script>
