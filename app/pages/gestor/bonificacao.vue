<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">Bonificação</h1>
        <p class="text-slate-500 mt-1">Cálculo e configuração de bônus</p>
      </div>
      <PeriodoSelector
        :mes="filtros.mes"
        :ano="filtros.ano"
        @update:mes="(val) => { filtros.mes = val; calcular() }"
        @update:ano="(val) => { filtros.ano = val; calcular() }"
      />
    </div>

    <div class="flex gap-2 border-b">
      <button v-for="tab in tabs" :key="tab.id" class="px-4 py-2 text-sm font-medium border-b-2 -mb-px"
        :class="activeTab === tab.id ? 'border-primary text-primary' : 'border-transparent text-slate-500'" @click="activeTab = tab.id">
        {{ tab.label }}
      </button>
    </div>

    <BonificacaoCalculo v-if="activeTab === 'calculo'" :bonificacoes="bonificacoes" :ano="filtros.ano" :mes="filtros.mes"
      @recalcular="calcular" @salvar="salvarHistorico" />

    <div v-else-if="activeTab === 'configuracao'" class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
      <h3 class="font-semibold mb-6">Configuração de Bônus por Nível</h3>
      <div class="space-y-4">
        <div v-for="config in configuracao" :key="config.nivel" class="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
          <div class="w-32"><BaseBadge>{{ config.nivel }}</BaseBadge></div>
          <div class="flex-1">
            <label class="text-xs text-slate-500">Bônus %</label>
            <BaseInput
              :model-value="String(config.percentual_bonus)"
              type="number"
              @update:model-value="config.percentual_bonus = Number($event)"
              class="w-24"
            />
          </div>
          <div class="flex-1">
            <label class="text-xs text-slate-500">Valor Fixo (R$)</label>
            <BaseInput
              :model-value="String(config.valor_fixo)"
              type="number"
              @update:model-value="config.valor_fixo = Number($event)"
              class="w-24"
            />
          </div>
          <div class="flex items-center gap-2">
            <input v-model="config.ativo" type="checkbox" class="w-4 h-4" />
            <label class="text-sm">Ativo</label>
          </div>
        </div>
      </div>
      <div class="mt-6 flex justify-end">
        <BaseButton variant="primary" @click="salvarConfiguracao">Salvar</BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import BaseButton from '~/components/BaseButton.vue'
import BaseInput from '~/components/BaseInput.vue'
import BaseBadge from '~/components/BaseBadge.vue'
import PeriodoSelector from '~/components/shared/PeriodoSelector.vue'
import BonificacaoCalculo from '~/components/metas/BonificacaoCalculo.vue'
import { useBonificacao } from '~/composables/useBonificacao'
import type { ConfiguracaoBonificacao, BonificacaoVendedor, NivelMeta } from '~/types/metas'

definePageMeta({ layout: 'default', middleware: ['role'] })

const { loading, getConfiguracao, atualizarConfiguracao, calcularBonificacaoEquipe, salvarHistoricoBonificacao } = useBonificacao()

const tabs = [{ id: 'calculo', label: 'Cálculo' }, { id: 'configuracao', label: 'Configuração' }]
const activeTab = ref('calculo')
const filtros = reactive({ ano: new Date().getFullYear(), mes: new Date().getMonth() + 1 })
const configuracao = ref<ConfiguracaoBonificacao[]>([])
const bonificacoes = ref<BonificacaoVendedor[]>([])

const carregarConfiguracao = async () => { configuracao.value = await getConfiguracao() }
const calcular = async () => { bonificacoes.value = await calcularBonificacaoEquipe(filtros.ano, filtros.mes) }

onMounted(async () => { await carregarConfiguracao(); await calcular() })

const salvarConfiguracao = async () => {
  for (const c of configuracao.value) {
    await atualizarConfiguracao(c.nivel as NivelMeta, { percentual_bonus: c.percentual_bonus, valor_fixo: c.valor_fixo, ativo: c.ativo })
  }
  await calcular()
}

const salvarHistorico = async () => { await salvarHistoricoBonificacao(bonificacoes.value) }
</script>
