// ============================================
// COMPOSABLE: useVendedorDashboard
// Lógica completa do dashboard do vendedor
// ============================================

import { ref, readonly } from 'vue'
import { useSupabaseClient, useSupabaseUser } from '#imports'
import type {
  DashboardVendedorData,
  VendedorPerfil,
  VendedorKpiPessoal,
  MiniRankingItem,
  MetricasPessoais,
  Conquista,
  HistoricoVendedor
} from '~/types/vendedor'
import { useVendas } from '~/composables/useVendas'

export const useVendedorDashboard = () => {
  const supabase = useSupabaseClient()
  const user = useSupabaseUser()
  const { formatarMoeda, formatarPercentual } = useVendas()

  // Estado
  const dados = ref<DashboardVendedorData | null>(null)
  const historico = ref<HistoricoVendedor | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // --- Buscar perfil do vendedor logado ---
  const buscarPerfil = async (): Promise<VendedorPerfil | null> => {
    if (!user.value) return null

    const { data } = await supabase
      .from('vendedores')
      .select('*')
      .eq('user_id', user.value.id)
      .single()

    if (!data) return null

    return {
      id: data.api_id || data.id,
      nome: data.nome,
      email: data.email,
      role: data.role,
      ativo: data.ativo,
      dataEntrada: data.created_at
    }
  }

  // --- Carregar dashboard do vendedor ---
  const carregarDashboard = async () => {
    loading.value = true
    error.value = null

    try {
      const perfil = await buscarPerfil()
      if (!perfil) {
        error.value = 'Vendedor não encontrado'
        return
      }

      const agora = new Date()
      const ano = agora.getFullYear()
      const mes = agora.getMonth() + 1

      // Buscar dados em paralelo
      const [kpis, ranking, metricas, conquistas, evolucaoSemanal] = await Promise.all([
        buscarKpis(perfil.id, ano, mes),
        buscarMiniRanking(perfil.id, ano, mes),
        buscarMetricas(perfil.id, ano, mes),
        buscarConquistas(perfil.id),
        buscarEvolucaoSemanal(perfil.id)
      ])

      // Buscar evolução 3 meses
      const evolucaoMensal = await buscarEvolucaoMensal(perfil.id, 3)

      dados.value = {
        perfil,
        kpis,
        miniRanking: ranking,
        metricas,
        conquistas,
        evolucaoSemanal,
        evolucaoMensal
      }
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  // --- Buscar KPIs pessoais ---
  const buscarKpis = async (
    vendedorId: number,
    ano: number,
    mes: number
  ): Promise<VendedorKpiPessoal> => {
    const inicioMes = new Date(ano, mes - 1, 1)
    const fimMes = new Date(ano, mes, 0)
    const hoje = new Date()
    const diasRestantes = fimMes.getDate() - hoje.getDate()

    // Buscar vendas do mês atual
    const { data: vendasMes } = await supabase
      .from('vendas_cache')
      .select('valor_liquido, valor_produtos, valor_acessorios, qtd_itens')
      .eq('vendedor_id', vendedorId)
      .gte('data_venda', inicioMes.toISOString())
      .eq('status', 'concluida')

    // Buscar vendas do mês anterior (para variação)
    const inicioMesAnterior = new Date(ano, mes - 2, 1)
    const fimMesAnterior = new Date(ano, mes - 1, 0)

    const { data: vendasMesAnterior } = await supabase
      .from('vendas_cache')
      .select('valor_liquido')
      .eq('vendedor_id', vendedorId)
      .gte('data_venda', inicioMesAnterior.toISOString())
      .lte('data_venda', fimMesAnterior.toISOString())
      .eq('status', 'concluida')

    const totalVendido = vendasMes?.reduce((acc: number, v: any) => acc + v.valor_liquido, 0) || 0
    const produtos = vendasMes?.reduce((acc: number, v: any) => acc + v.valor_produtos, 0) || 0
    const acessorios = vendasMes?.reduce((acc: number, v: any) => acc + v.valor_acessorios, 0) || 0
    const produtosQtd = vendasMes?.length || 0

    const totalMesAnterior = vendasMesAnterior?.reduce((acc: number, v: any) => acc + v.valor_liquido, 0) || 0

    // Projeção
    const diasPassados = hoje.getDate()
    const projecaoMes = diasPassados > 0
      ? (totalVendido / diasPassados) * fimMes.getDate()
      : 0

    // Variação
    const variacaoMesAnterior = totalMesAnterior > 0
      ? ((totalVendido - totalMesAnterior) / totalMesAnterior) * 100
      : 0

    return {
      totalVendido,
      projecaoMes,
      diasRestantes,
      produtos,
      produtosQtd,
      acessorios,
      acessoriosQtd: vendasMes?.reduce((acc: number, v: any) => acc + (v.qtd_itens || 0), 0) || 0,
      taxaAcessorios: produtos > 0 ? (acessorios / produtos) * 100 : 0,
      variacaoMesAnterior
    }
  }

  // --- Buscar mini-ranking (1 acima, você, 1 abaixo) ---
  const buscarMiniRanking = async (
    vendedorId: number,
    ano: number,
    mes: number
  ): Promise<MiniRankingItem[]> => {
    const proximoMes = mes + 1 > 12 ? 1 : mes + 1
    const proximoAno = mes + 1 > 12 ? ano + 1 : ano

    const { data: ranking } = await supabase
      .from('vendas_por_vendedor_mes')
      .select('vendedor_id, vendedor_nome, total_vendas')
      .gte('mes', `${ano}-${String(mes).padStart(2, '0')}-01`)
      .lt('mes', `${proximoAno}-${String(proximoMes).padStart(2, '0')}-01`)
      .order('total_vendas', { ascending: false })

    if (!ranking) return []

    // Encontrar posição do vendedor
    const posicaoAtual = ranking.findIndex((r: any) => r.vendedor_id === vendedorId)
    if (posicaoAtual === -1) return []

    const vendedorAtual = ranking[posicaoAtual]
    const resultado: MiniRankingItem[] = []

    // Vendedor acima
    if (posicaoAtual > 0) {
      const acima = ranking[posicaoAtual - 1]
      resultado.push({
        posicao: posicaoAtual,
        id: acima.vendedor_id,
        nome: acima.vendedor_nome,
        totalVendas: acima.total_vendas,
        diferenca: acima.total_vendas - vendedorAtual.total_vendas,
        isCurrentUser: false
      })
    }

    // Vendedor atual
    resultado.push({
      posicao: posicaoAtual + 1,
      id: vendedorId,
      nome: vendedorAtual.vendedor_nome,
      totalVendas: vendedorAtual.total_vendas,
      diferenca: 0,
      isCurrentUser: true
    })

    // Vendedor abaixo
    if (posicaoAtual < ranking.length - 1) {
      const abaixo = ranking[posicaoAtual + 1]
      resultado.push({
        posicao: posicaoAtual + 2,
        id: abaixo.vendedor_id,
        nome: abaixo.vendedor_nome,
        totalVendas: abaixo.total_vendas,
        diferenca: vendedorAtual.total_vendas - abaixo.total_vendas,
        isCurrentUser: false
      })
    }

    return resultado
  }

  // --- Buscar métricas pessoais ---
  const buscarMetricas = async (
    vendedorId: number,
    ano: number,
    mes: number
  ): Promise<MetricasPessoais> => {
    const inicioMes = new Date(ano, mes - 1, 1)
    const fimMes = new Date(ano, mes, 0)
    const proximoMes = mes + 1 > 12 ? 1 : mes + 1
    const proximoAno = mes + 1 > 12 ? ano + 1 : ano

    // Vendas do mês
    const { data: vendas } = await supabase
      .from('vendas_cache')
      .select('data_venda, valor_liquido, valor_produtos, valor_acessorios')
      .eq('vendedor_id', vendedorId)
      .gte('data_venda', inicioMes.toISOString())
      .eq('status', 'concluida')

    // Metas do mês
    const { data: metas } = await supabase
      .from('metas_mensais')
      .select('nivel, valor')
      .eq('ano', ano)
      .eq('mes', mes)
      .eq('ativo', true)
      .order('valor', { ascending: true })

    // Totais da equipe
    const { data: equipe } = await supabase
      .from('vendas_por_vendedor_mes')
      .select('total_vendas, ticket_medio')
      .gte('mes', `${ano}-${String(mes).padStart(2, '0')}-01`)
      .lt('mes', `${proximoAno}-${String(proximoMes).padStart(2, '0')}-01`)

    const totalVendedor = vendas?.reduce((acc: number, v: any) => acc + v.valor_liquido, 0) || 0
    const totalEquipe = equipe?.reduce((acc: number, v: any) => acc + v.total_vendas, 0) || 0
    const ticketMedioEquipe = equipe?.length
      ? equipe.reduce((acc: number, v: any) => acc + v.ticket_medio, 0) / equipe.length
      : 0

    // Dias ativos
    const diasUnicos = new Set(vendas?.map((v: any) => v.data_venda.split('T')[0]))
    const diasAtivos = diasUnicos.size

    // Próxima meta
    const metaAtual = metas?.find((m: any) => m.valor > totalVendedor) || metas?.[metas.length - 1]

    // Melhor dia
    const vendasPorDia = vendas?.reduce((acc: Record<string, number>, v: any) => {
      const dia = new Date(v.data_venda).toLocaleDateString('pt-BR', { weekday: 'short' })
      acc[dia] = (acc[dia] || 0) + v.valor_liquido
      return acc
    }, {} as Record<string, number>) || {}

    const melhorDia = Object.entries(vendasPorDia)
      .sort((a, b) => b[1] - a[1])[0]?.[0] || '-'

    // Ticket médio
    const ticketMedio = vendas?.length ? totalVendedor / vendas.length : 0

    // Produtos e acessórios
    const totalProdutos = vendas?.reduce((acc: number, v: any) => acc + v.valor_produtos, 0) || 0
    const totalAcessorios = vendas?.reduce((acc: number, v: any) => acc + v.valor_acessorios, 0) || 0

    return {
      proximaMeta: metaAtual?.nivel || 'META 1',
      proximaMetaValor: metaAtual?.valor || 0,
      atingimentoMeta: metaAtual?.valor ? (totalVendedor / metaAtual.valor) * 100 : 0,
      faltaParaMeta: Math.max((metaAtual?.valor || 0) - totalVendedor, 0),
      diasAtivos,
      diasNoMes: fimMes.getDate(),
      consistencia: (diasAtivos / new Date().getDate()) * 100,
      ticketMedio,
      ticketMedioEquipe,
      vsEquipe: ticketMedioEquipe > 0 ? ((ticketMedio - ticketMedioEquipe) / ticketMedioEquipe) * 100 : 0,
      participacao: totalEquipe > 0 ? (totalVendedor / totalEquipe) * 100 : 0,
      acessorioPorProduto: totalProdutos > 0 ? totalAcessorios / totalProdutos : 0,
      melhorDia,
      streak: await calcularStreak(vendedorId),
      recorde: await buscarRecorde(vendedorId),
      crescimento: 0
    }
  }

  // --- Calcular streak (dias consecutivos) ---
  const calcularStreak = async (vendedorId: number): Promise<number> => {
    const { data } = await supabase
      .from('vendas_cache')
      .select('data_venda')
      .eq('vendedor_id', vendedorId)
      .eq('status', 'concluida')
      .order('data_venda', { ascending: false })
      .limit(30)

    if (!data?.length) return 0

    const diasComVenda = [...new Set(data.map((v: any) => v.data_venda.split('T')[0]))]
      .sort((a, b) => b.localeCompare(a))

    let streak = 0
    const dataEsperada = new Date()
    dataEsperada.setHours(0, 0, 0, 0)

    for (const dia of diasComVenda) {
      const dataVenda = new Date(dia)
      dataVenda.setHours(0, 0, 0, 0)

      // Pular fins de semana
      while (dataEsperada.getDay() === 0 || dataEsperada.getDay() === 6) {
        dataEsperada.setDate(dataEsperada.getDate() - 1)
      }

      if (dataVenda.getTime() === dataEsperada.getTime()) {
        streak++
        dataEsperada.setDate(dataEsperada.getDate() - 1)
      } else {
        break
      }
    }

    return streak
  }

  // --- Buscar recorde pessoal (melhor mês) ---
  const buscarRecorde = async (vendedorId: number): Promise<number> => {
    const { data } = await supabase
      .from('vendas_por_vendedor_mes')
      .select('total_vendas')
      .eq('vendedor_id', vendedorId)
      .order('total_vendas', { ascending: false })
      .limit(1)
      .single()

    return data?.total_vendas || 0
  }

  // --- Buscar conquistas ---
  const buscarConquistas = async (vendedorId: number): Promise<Conquista[]> => {
    const conquistasPossiveis: Conquista[] = [
      { id: 'primeira_venda', nome: 'Primeira Venda', descricao: 'Realizou sua primeira venda', icone: '🎯', conquistada: false },
      { id: 'meta_1', nome: 'Meta 1', descricao: 'Atingiu a Meta 1', icone: '🥉', conquistada: false },
      { id: 'meta_2', nome: 'Meta 2', descricao: 'Atingiu a Meta 2', icone: '🥈', conquistada: false },
      { id: 'meta_3', nome: 'Meta 3', descricao: 'Atingiu a Meta 3', icone: '🥇', conquistada: false },
      { id: 'super_meta', nome: 'Super Meta', descricao: 'Atingiu a Super Meta', icone: '🏆', conquistada: false },
      { id: 'top_3', nome: 'Top 3', descricao: 'Ficou entre os 3 melhores do mês', icone: '🌟', conquistada: false },
      { id: 'streak_5', nome: 'Consistente', descricao: '5 dias seguidos com vendas', icone: '🔥', conquistada: false },
      { id: 'lider_mes', nome: 'Líder do Mês', descricao: 'Foi o líder de vendas do mês', icone: '👑', conquistada: false }
    ]

    // Verificar quais foram conquistadas (simplificado)
    const { data: vendas } = await supabase
      .from('vendas_cache')
      .select('id')
      .eq('vendedor_id', vendedorId)
      .limit(1)

    if (vendas?.length) {
      conquistasPossiveis[0].conquistada = true
    }

    return conquistasPossiveis
  }

  // --- Buscar evolução semanal (últimos 7 dias) ---
  const buscarEvolucaoSemanal = async (
    vendedorId: number
  ): Promise<{ dia: string; valor: number }[]> => {
    const resultado: { dia: string; valor: number }[] = []
    const hoje = new Date()

    for (let i = 6; i >= 0; i--) {
      const data = new Date(hoje)
      data.setDate(data.getDate() - i)

      const diaStr = data.toISOString().split('T')[0]
      const diaSemana = data.toLocaleDateString('pt-BR', { weekday: 'short' })

      const { data: vendas } = await supabase
        .from('vendas_cache')
        .select('valor_liquido')
        .eq('vendedor_id', vendedorId)
        .gte('data_venda', `${diaStr}T00:00:00`)
        .lt('data_venda', `${diaStr}T23:59:59`)
        .eq('status', 'concluida')

      resultado.push({
        dia: diaSemana,
        valor: vendas?.reduce((acc: number, v: any) => acc + v.valor_liquido, 0) || 0
      })
    }

    return resultado
  }

  // --- Buscar evolução mensal ---
  const buscarEvolucaoMensal = async (
    vendedorId: number,
    meses: number
  ): Promise<{ mes: string; valor: number }[]> => {
    const resultado: { mes: string; valor: number }[] = []
    const hoje = new Date()

    for (let i = meses - 1; i >= 0; i--) {
      const data = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1)
      const mesStr = data.toISOString().substring(0, 7)
      const mesFormatado = data.toLocaleDateString('pt-BR', { month: 'short' })

      const { data: vendas } = await supabase
        .from('vendas_por_vendedor_mes')
        .select('total_vendas')
        .eq('vendedor_id', vendedorId)
        .gte('mes', `${mesStr}-01`)
        .lt('mes', `${mesStr}-32`)
        .single()

      resultado.push({
        mes: mesFormatado,
        valor: vendas?.total_vendas || 0
      })
    }

    return resultado
  }

  // --- Carregar histórico 12M ---
  const carregarHistorico = async () => {
    loading.value = true

    try {
      const perfil = await buscarPerfil()
      if (!perfil) return

      const vendedorId = perfil.id
      const hoje = new Date()

      const evolucao: HistoricoVendedor['evolucao'] = []

      for (let i = 11; i >= 0; i--) {
        const data = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1)
        const mesStr = data.toISOString().substring(0, 7)

        const { data: vendas } = await supabase
          .from('vendas_por_vendedor_mes')
          .select('*')
          .eq('vendedor_id', vendedorId)
          .gte('mes', `${mesStr}-01`)
          .lt('mes', `${mesStr}-32`)
          .single()

        evolucao.push({
          mes: mesStr,
          mesFormatado: data.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' }),
          total: vendas?.total_vendas || 0,
          produtos: vendas?.total_produtos || 0,
          acessorios: vendas?.total_acessorios || 0,
          ranking: 0
        })
      }

      // Calcular métricas
      const totais = evolucao.filter(e => e.total > 0)
      const total12m = evolucao.reduce((acc, e) => acc + e.total, 0)
      const mediaMensal = totais.length ? total12m / totais.length : 0

      const ordenados = [...evolucao].filter(e => e.total > 0).sort((a, b) => b.total - a.total)
      const melhorMes = ordenados[0] || { mesFormatado: '-', total: 0 }
      const menorMes = ordenados[ordenados.length - 1] || { mesFormatado: '-', total: 0 }

      const variabilidade = mediaMensal > 0
        ? (Math.sqrt(totais.reduce((acc, e) => acc + Math.pow(e.total - mediaMensal, 2), 0) / totais.length) / mediaMensal) * 100
        : 0

      historico.value = {
        total12m,
        mediaMensal,
        mediaDiaria: mediaMensal / 22,
        variabilidade,
        melhorMes: { mes: melhorMes.mesFormatado, valor: melhorMes.total },
        menorMes: { mes: menorMes.mesFormatado, valor: menorMes.total },
        mesesEmAlta: totais.filter((e, i) => i > 0 && e.total > totais[i - 1].total).length,
        projecao3m: evolucao.slice(-3).reduce((acc, e) => acc + e.total, 0) / 3,
        crescimentoComposto: 0,
        posicaoAcumulada: 0,
        participacaoMedia: 0,
        evolucao,
        comparativoTop3: [],
        historicoNiveis: []
      }
    } catch (e: any) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  // --- Formatadores ---
  const formatarValor = (valor: number) => formatarMoeda(valor)
  const formatarPercent = (valor: number) => formatarPercentual(valor)

  return {
    dados: readonly(dados),
    historico: readonly(historico),
    loading: readonly(loading),
    error: readonly(error),
    carregarDashboard,
    carregarHistorico,
    formatarValor,
    formatarPercent
  }
}
