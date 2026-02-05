// ============================================
// COMPOSABLE: useGestorDashboard
// Lógica completa do dashboard do gestor
// ============================================

import { ref, readonly } from 'vue'
import { useSupabaseClient } from '#imports'
import type {
  DashboardGestorData,
  GapAnalysis,
  VendedorRanking,
  EvolucaoMensal,
  FiltrosPeriodo
} from '~/types/gestor'
import { useSupabaseVendas } from '~/composables/useSupabaseVendas'
import { useVendas } from '~/composables/useVendas'

export const useGestorDashboard = () => {
  const {
    getVendasPorVendedorMes,
    getMetasMes,
    getTotaisMes,
    loading,
    error
  } = useSupabaseVendas()

  const { formatarMoeda, formatarPercentual } = useVendas()

  // Estado reativo
  const dados = ref<DashboardGestorData | null>(null)
  const filtros = ref<FiltrosPeriodo>({
    ano: new Date().getFullYear(),
    mes: new Date().getMonth() + 1
  })

  // --- Carregar dados do dashboard ---
  const carregarDashboard = async () => {
    const { ano, mes } = filtros.value

    // Buscar dados em paralelo
    const [vendedores, metas, totais] = await Promise.all([
      getVendasPorVendedorMes(ano, mes),
      getMetasMes(ano, mes),
      getTotaisMes(ano, mes)
    ])

    // Meta atual (primeira não atingida ou última)
    const metaAtual = metas.find(m => m.valor > totais.totalVendas) || metas[metas.length - 1]

    // Calcular gap
    const gap = calcularGap(totais.totalVendas, metaAtual?.valor || 0, mes, ano)

    // Montar ranking
    const ranking = montarRanking(vendedores, totais.totalVendas)

    // Buscar evolução 12 meses
    const evolucao = await buscarEvolucao12Meses(ano, mes)

    dados.value = {
      ...totais,
      metaAtual: metaAtual?.valor || 0,
      metaNivel: metaAtual?.nivel || 'META 1',
      atingimentoMeta: metaAtual?.valor ? (totais.totalVendas / metaAtual.valor) * 100 : 0,
      gap,
      ranking,
      evolucao,
      vendedoresAtivos: vendedores.filter(v => v.total_vendas > 0).length
    }
  }

  // --- Calcular análise de gap ---
  const calcularGap = (
    totalVendas: number,
    meta: number,
    mes: number,
    ano: number
  ): GapAnalysis => {
    const hoje = new Date()
    const inicioMes = new Date(ano, mes - 1, 1)
    const fimMes = new Date(ano, mes, 0)

    const diasNoMes = fimMes.getDate()
    const diaAtual = hoje.getMonth() + 1 === mes && hoje.getFullYear() === ano
      ? hoje.getDate()
      : diasNoMes

    const diasRestantes = diasNoMes - diaAtual
    const diasUteis = calcularDiasUteis(inicioMes, fimMes)

    // Onde deveria estar (proporcional ao dia)
    const ondeDeveria = (meta * diaAtual) / diasNoMes

    // Onde está
    const ondeEsta = totalVendas
    const progressoAtual = meta > 0 ? (ondeEsta / meta) * 100 : 0

    // Gap
    const gap = ondeEsta - ondeDeveria
    const gapPercentual = ondeDeveria > 0 ? (gap / ondeDeveria) * 100 : 0

    return {
      progressoAtual,
      ondeDeveria,
      ondeEsta,
      gap,
      gapPercentual,
      diasRestantes,
      diasUteis,
      acimaMeta: gap >= 0
    }
  }

  // --- Calcular dias úteis (simplificado) ---
  const calcularDiasUteis = (inicio: Date, fim: Date): number => {
    let count = 0
    const current = new Date(inicio)

    while (current <= fim) {
      const dia = current.getDay()
      if (dia !== 0 && dia !== 6) count++ // Não conta sábado e domingo
      current.setDate(current.getDate() + 1)
    }

    return count
  }

  // --- Montar ranking de vendedores ---
  const montarRanking = (
    vendedores: any[],
    totalEquipe: number
  ): VendedorRanking[] => {
    return vendedores
      .map(v => ({
        id: v.vendedor_id,
        nome: v.vendedor_nome,
        totalVendas: v.total_vendas,
        qtdVendas: v.qtd_vendas,
        ticketMedio: v.ticket_medio,
        produtos: v.total_produtos,
        acessorios: v.total_acessorios,
        taxaAcessorios: v.taxa_acessorios,
        participacao: totalEquipe > 0 ? (v.total_vendas / totalEquipe) * 100 : 0,
        metaAtingida: false, // Será calculado com meta individual
        posicao: 0
      }))
      .sort((a, b) => b.totalVendas - a.totalVendas)
      .map((v, i) => ({ ...v, posicao: i + 1 }))
  }

  // --- Buscar evolução 12 meses ---
  const buscarEvolucao12Meses = async (
    anoAtual: number,
    mesAtual: number
  ): Promise<EvolucaoMensal[]> => {
    const evolucao: EvolucaoMensal[] = []
    const supabase = useSupabaseClient()

    // Calcular range de 12 meses
    for (let i = 11; i >= 0; i--) {
      let mes = mesAtual - i
      let ano = anoAtual

      while (mes <= 0) {
        mes += 12
        ano -= 1
      }

      const mesStr = `${ano}-${String(mes).padStart(2, '0')}`
      const proximoMes = mes + 1 > 12 ? 1 : mes + 1
      const proximoAno = mes + 1 > 12 ? ano + 1 : ano

      // Buscar totais do mês
      const { data } = await supabase
        .from('vendas_por_vendedor_mes')
        .select('total_vendas, total_produtos, total_acessorios')
        .gte('mes', `${mesStr}-01`)
        .lt('mes', `${proximoAno}-${String(proximoMes).padStart(2, '0')}-01`)

      const total = data?.reduce((acc: number, v: any) => acc + (v.total_vendas || 0), 0) || 0
      const produtos = data?.reduce((acc: number, v: any) => acc + (v.total_produtos || 0), 0) || 0
      const acessorios = data?.reduce((acc: number, v: any) => acc + (v.total_acessorios || 0), 0) || 0

      evolucao.push({
        mes: mesStr,
        mesFormatado: new Date(ano, mes - 1).toLocaleDateString('pt-BR', {
          month: 'short',
          year: '2-digit'
        }),
        total,
        produtos,
        acessorios
      })
    }

    return evolucao
  }

  // --- Atualizar filtros ---
  const setFiltros = (novosFiltros: Partial<FiltrosPeriodo>) => {
    filtros.value = { ...filtros.value, ...novosFiltros }
    carregarDashboard()
  }

  // --- Formatadores ---
  const formatarValor = (valor: number) => formatarMoeda(valor)
  const formatarPercent = (valor: number) => formatarPercentual(valor)

  return {
    // Estado
    dados: readonly(dados),
    filtros: readonly(filtros),
    loading,
    error,

    // Ações
    carregarDashboard,
    setFiltros,

    // Formatadores
    formatarValor,
    formatarPercent
  }
}
