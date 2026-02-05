<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl shadow-soft overflow-hidden">
    <div class="p-4 border-b flex items-center justify-between">
      <div>
        <h3 class="font-semibold">Cálculo de Bonificação</h3>
        <p class="text-sm text-slate-500">{{ mesFormatado }} - {{ bonificacoes.length }} vendedores</p>
      </div>
      <div class="flex gap-2">
        <BaseButton variant="ghost" size="sm" @click="$emit('recalcular')">Recalcular</BaseButton>
        <BaseButton variant="primary" size="sm" @click="$emit('salvar')">Salvar</BaseButton>
      </div>
    </div>

    <div class="grid grid-cols-4 gap-4 p-4 bg-slate-50 dark:bg-slate-800/50">
      <div class="text-center">
        <p class="text-xs text-slate-500">Total Vendas</p>
        <p class="text-lg font-bold">{{ formatarMoeda(totalVendas) }}</p>
      </div>
      <div class="text-center">
        <p class="text-xs text-slate-500">Total Bônus</p>
        <p class="text-lg font-bold text-success">{{ formatarMoeda(totalBonus) }}</p>
      </div>
      <div class="text-center">
        <p class="text-xs text-slate-500">Salários</p>
        <p class="text-lg font-bold">{{ formatarMoeda(totalSalarios) }}</p>
      </div>
      <div class="text-center">
        <p class="text-xs text-slate-500">Total a Pagar</p>
        <p class="text-lg font-bold text-primary">{{ formatarMoeda(totalAPagar) }}</p>
      </div>
    </div>

    <table class="w-full">
      <thead class="bg-slate-50 dark:bg-slate-800">
        <tr>
          <th class="text-left py-3 px-4 text-xs font-medium text-slate-500 uppercase">Vendedor</th>
          <th class="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase">Vendas</th>
          <th class="text-center py-3 px-4 text-xs font-medium text-slate-500 uppercase">Nível</th>
          <th class="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase">Salário</th>
          <th class="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase">Bônus</th>
          <th class="text-right py-3 px-4 text-xs font-medium text-slate-500 uppercase">Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="b in bonificacoes" :key="b.vendedor_id" class="border-b border-slate-100">
          <td class="py-3 px-4 font-medium">{{ b.vendedor_nome }}</td>
          <td class="py-3 px-4 text-right">{{ formatarMoeda(b.total_vendas) }}</td>
          <td class="py-3 px-4 text-center">
            <BaseBadge v-if="b.nivel_atingido" :variant="getNivelVariant(b.nivel_atingido)">
              {{ getNivelLabel(b.nivel_atingido) }}
            </BaseBadge>
            <span v-else class="text-slate-400">-</span>
          </td>
          <td class="py-3 px-4 text-right">{{ formatarMoeda(b.salario_fixo) }}</td>
          <td class="py-3 px-4 text-right text-success">{{ formatarMoeda(b.bonus_total) }}</td>
          <td class="py-3 px-4 text-right font-bold text-primary">{{ formatarMoeda(b.total_a_receber) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '~/components/BaseButton.vue'
import BaseBadge from '~/components/BaseBadge.vue'
import type { BonificacaoVendedor, NivelMeta } from '~/types/metas'
import { NIVEIS_META } from '~/types/metas'

interface Props { bonificacoes: BonificacaoVendedor[]; ano: number; mes: number }
const props = defineProps<Props>()
defineEmits<{ 'recalcular': [], 'salvar': [] }>()

const mesFormatado = computed(() => new Date(props.ano, props.mes - 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }))
const totalVendas = computed(() => props.bonificacoes.reduce((a, b) => a + b.total_vendas, 0))
const totalSalarios = computed(() => props.bonificacoes.reduce((a, b) => a + b.salario_fixo, 0))
const totalBonus = computed(() => props.bonificacoes.reduce((a, b) => a + b.bonus_total, 0))
const totalAPagar = computed(() => props.bonificacoes.reduce((a, b) => a + b.total_a_receber, 0))

const getNivelLabel = (n: NivelMeta) => NIVEIS_META.find(x => x.id === n)?.label || n
const getNivelVariant = (n: NivelMeta): 'info' | 'success' | 'warning' | 'error' =>
  ({ META_1: 'info', META_2: 'success', META_3: 'warning', SUPER_META: 'error' }[n] as any) || 'info'
const formatarMoeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
</script>
