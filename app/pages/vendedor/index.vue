<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <!-- Avatar -->
        <div class="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
          <span class="text-xl font-bold text-primary">
            {{ getIniciais(dados?.perfil.nome || '') }}
          </span>
        </div>

        <div>
          <h1 class="text-2xl font-bold text-slate-900 dark:text-white">
            Meu Dashboard
          </h1>
          <p class="text-slate-500">
            Olá, {{ dados?.perfil.nome?.split(' ')[0] || 'Vendedor' }}!
          </p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <!-- Posição no ranking -->
        <div
          v-if="dados?.miniRanking.find(r => r.isCurrentUser)"
          class="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg"
        >
          <TrophyIcon class="w-5 h-5 text-primary" />
          <span class="font-bold text-primary">
            {{ dados.miniRanking.find(r => r.isCurrentUser)?.posicao }}º lugar
          </span>
        </div>

        <!-- Conquistas -->
        <div class="flex items-center gap-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <span class="text-lg">🏆</span>
          <span class="text-sm font-medium text-slate-600 dark:text-slate-300">
            {{ conquistasTotal }}
          </span>
        </div>

        <!-- Atualizar -->
        <BaseButton
          variant="ghost"
          size="sm"
          @click="recarregar"
        >
          <ArrowPathIcon class="w-4 h-4" />
        </BaseButton>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading && !dados" class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
    </div>

    <!-- Conteúdo -->
    <template v-else-if="dados">
      <!-- KPIs -->
      <VendedorKpiGrid
        :kpis="dados.kpis"
        :formatar-valor="formatarValor"
        :formatar-percent="formatarPercent"
      />

      <!-- Grid: Mini-ranking + Métricas -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Mini-ranking -->
        <VendedorMiniRanking
          :ranking="dados.miniRanking"
          :formatar-valor="formatarValor"
        />

        <!-- Métricas (2 colunas) -->
        <div class="lg:col-span-2">
          <VendedorMetricas
            :metricas="dados.metricas"
            :formatar-valor="formatarValor"
            :formatar-percent="formatarPercent"
          />
        </div>
      </div>

      <!-- Grid: Evolução + Conquistas + Equipe -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Evolução -->
        <VendedorEvolucao
          :evolucao-semanal="dados.evolucaoSemanal"
          :evolucao-mensal="dados.evolucaoMensal"
          :formatar-valor="formatarValor"
        />

        <!-- Conquistas -->
        <VendedorConquistas
          :conquistas="dados.conquistas"
        />

        <!-- Equipe Resumo -->
        <VendedorEquipeResumo
          :meta-equipe="metaEquipe"
          :total-equipe="totalEquipe"
          :formatar-valor="formatarValor"
          :formatar-percent="formatarPercent"
        />
      </div>
    </template>

    <!-- Erro -->
    <div v-else-if="error" class="bg-error/10 text-error p-4 rounded-lg">
      <p class="font-medium">Erro ao carregar dados</p>
      <p class="text-sm mt-1">{{ error }}</p>
      <BaseButton variant="ghost" size="sm" class="mt-2" @click="recarregar">
        Tentar novamente
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { TrophyIcon, ArrowPathIcon } from '@heroicons/vue/24/outline'
import BaseButton from '~/components/BaseButton.vue'
import VendedorKpiGrid from '~/components/vendedor/VendedorKpiGrid.vue'
import VendedorMiniRanking from '~/components/vendedor/VendedorMiniRanking.vue'
import VendedorMetricas from '~/components/vendedor/VendedorMetricas.vue'
import VendedorConquistas from '~/components/vendedor/VendedorConquistas.vue'
import VendedorEvolucao from '~/components/vendedor/VendedorEvolucao.vue'
import VendedorEquipeResumo from '~/components/vendedor/VendedorEquipeResumo.vue'
import { useVendedorDashboard } from '~/composables/useVendedorDashboard'
import { useSupabaseVendas } from '~/composables/useSupabaseVendas'

definePageMeta({
  layout: 'default',
  middleware: ['role']
})

const {
  dados,
  loading,
  error,
  carregarDashboard,
  formatarValor,
  formatarPercent
} = useVendedorDashboard()

// Buscar totais da equipe
const { getTotaisMes, getMetasMes } = useSupabaseVendas()

const metaEquipe = ref(0)
const totalEquipe = ref(0)

// Carregar dados
onMounted(async () => {
  await carregarDashboard()

  // Carregar dados da equipe
  const agora = new Date()
  const totais = await getTotaisMes(agora.getFullYear(), agora.getMonth() + 1)
  const metas = await getMetasMes(agora.getFullYear(), agora.getMonth() + 1)

  totalEquipe.value = totais.totalVendas
  metaEquipe.value = metas[0]?.valor || 570000
})

const recarregar = () => carregarDashboard()

const conquistasTotal = computed(() => {
  const conquistadas = dados.value?.conquistas.filter(c => c.conquistada).length || 0
  const total = dados.value?.conquistas.length || 0
  return `${conquistadas}/${total}`
})

const getIniciais = (nome: string) => {
  return nome
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase()
}
</script>
