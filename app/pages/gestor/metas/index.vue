<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Gestão de Metas</h1>
        <p class="text-slate-500 mt-1">Configure as metas mensais da equipe</p>
      </div>
      <PeriodoSelector
        :mes="filtros.mes"
        :ano="filtros.ano"
        @update:mes="(val) => { filtros.mes = val; carregarMetas() }"
        @update:ano="(val) => { filtros.ano = val; carregarMetas() }"
      />
    </div>

    <div v-if="resumo" class="grid grid-cols-4 gap-4">
      <KpiCard title="Meta Geral" :value="formatarMoeda(resumo.mesAtual.metaGeral)" :icon="FlagIcon" variant="orange" />
      <KpiCard title="Total Vendas" :value="formatarMoeda(resumo.mesAtual.totalVendas)" :icon="CurrencyDollarIcon" variant="blue" />
      <KpiCard title="Atingimento" :value="`${resumo.mesAtual.atingimento.toFixed(1)}%`" :icon="ChartBarIcon" :variant="resumo.mesAtual.atingimento >= 100 ? 'blue' : 'yellow'" />
      <KpiCard title="Projeção" :value="formatarMoeda(resumo.mesAtual.projecao)" :subtitle="`${resumo.mesAtual.diasRestantes} dias restantes`" :icon="ArrowTrendingUpIcon" variant="blue" />
    </div>

    <MetasTable :metas="metas" :ano="filtros.ano" :mes="filtros.mes" :total-vendas="resumo?.mesAtual.totalVendas || 0"
      @nova-meta="abrirModal()" @editar="abrirModal($event)" @deletar="confirmarDeletar($event)" @copiar-anterior="copiarMesAnterior" />

    <ModalDialog v-model="modalAberto" :title="metaEditando ? 'Editar Meta' : 'Nova Meta'">
      <MetaForm :meta="metaEditando" @salvar="salvarMeta" @cancelar="fecharModal" />
    </ModalDialog>

    <ModalDialog v-model="confirmacaoAberta" title="Confirmar Exclusão">
      <p class="mb-6">Tem certeza que deseja excluir a meta <strong>{{ metaParaDeletar?.nivel }}</strong>?</p>
      <div class="flex justify-end gap-3">
        <BaseButton variant="ghost" @click="confirmacaoAberta = false">Cancelar</BaseButton>
        <BaseButton variant="primary" class="bg-error" @click="deletarMeta">Excluir</BaseButton>
      </div>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { FlagIcon, CurrencyDollarIcon, ChartBarIcon, ArrowTrendingUpIcon } from '@heroicons/vue/24/outline'
import KpiCard from '~/components/KpiCard.vue'
import BaseButton from '~/components/BaseButton.vue'
import ModalDialog from '~/components/ModalDialog.vue'
import PeriodoSelector from '~/components/shared/PeriodoSelector.vue'
import MetasTable from '~/components/metas/MetasTable.vue'
import MetaForm from '~/components/metas/MetaForm.vue'
import { useMetas } from '~/composables/useMetas'
import type { MetaMensal, MetaMensalForm, ResumoMetas } from '~/types/metas'

definePageMeta({ layout: 'default', middleware: ['role'] })

const { loading, getMetasMes, criarMeta, atualizarMeta, deletarMeta: deletarMetaApi, copiarMetasMesAnterior, getResumoMetas } = useMetas()
const formatarMoeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const filtros = reactive({ ano: new Date().getFullYear(), mes: new Date().getMonth() + 1 })
const metas = ref<MetaMensal[]>([])
const resumo = ref<ResumoMetas | null>(null)
const modalAberto = ref(false)
const confirmacaoAberta = ref(false)
const metaEditando = ref<MetaMensal | undefined>()
const metaParaDeletar = ref<MetaMensal | null>(null)

const carregarMetas = async () => {
  metas.value = await getMetasMes(filtros.ano, filtros.mes)
  resumo.value = await getResumoMetas(filtros.ano, filtros.mes)
}
onMounted(carregarMetas)

const abrirModal = (meta?: MetaMensal) => { metaEditando.value = meta; modalAberto.value = true }
const fecharModal = () => { modalAberto.value = false; metaEditando.value = undefined }

const salvarMeta = async (form: MetaMensalForm) => {
  const ok = metaEditando.value?.id ? await atualizarMeta(metaEditando.value.id, form) : !!(await criarMeta(form))
  if (ok) { fecharModal(); carregarMetas() }
}

const confirmarDeletar = (meta: MetaMensal) => { metaParaDeletar.value = meta; confirmacaoAberta.value = true }
const deletarMeta = async () => {
  if (metaParaDeletar.value && await deletarMetaApi(metaParaDeletar.value.id)) {
    confirmacaoAberta.value = false; metaParaDeletar.value = null; carregarMetas()
  }
}

const copiarMesAnterior = async () => { if (await copiarMetasMesAnterior(filtros.ano, filtros.mes)) carregarMetas() }
</script>
