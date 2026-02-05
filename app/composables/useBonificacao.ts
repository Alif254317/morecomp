import { ref, readonly } from 'vue'
import { useSupabaseClient } from '#imports'
import type { ConfiguracaoBonificacao, BonificacaoVendedor, NivelMeta } from '~/types/metas'

export const useBonificacao = () => {
  const supabase = useSupabaseClient()
  const loading = ref(false)
  const error = ref<string | null>(null)

  const getConfiguracao = async (): Promise<ConfiguracaoBonificacao[]> => {
    const { data, error: err } = await supabase
      .from('configuracao_bonificacao')
      .select('*')
      .order('nivel')

    if (err) { error.value = err.message; return [] }
    return data as ConfiguracaoBonificacao[]
  }

  const atualizarConfiguracao = async (nivel: NivelMeta, config: Partial<ConfiguracaoBonificacao>): Promise<boolean> => {
    loading.value = true
    const { error: err } = await supabase
      .from('configuracao_bonificacao')
      .update({ ...config, updated_at: new Date().toISOString() })
      .eq('nivel', nivel)

    loading.value = false
    if (err) { error.value = err.message; return false }
    return true
  }

  const calcularBonificacaoEquipe = async (ano: number, mes: number): Promise<BonificacaoVendedor[]> => {
    loading.value = true

    const { data: vendedores } = await supabase
      .from('vendedores')
      .select('id, nome, salario_fixo')
      .eq('ativo', true)

    if (!vendedores?.length) { loading.value = false; return [] }

    const config = await getConfiguracao()

    const { data: metas } = await supabase
      .from('metas_mensais')
      .select('nivel, valor')
      .eq('ano', ano)
      .eq('mes', mes)
      .eq('ativo', true)
      .order('valor', { ascending: false })

    const { data: vendas } = await supabase
      .from('vendas_por_vendedor_mes')
      .select('*')
      .gte('mes', `${ano}-${String(mes).padStart(2, '0')}-01`)

    const resultado: BonificacaoVendedor[] = []

    for (const vendedor of vendedores) {
      const vendasVendedor = vendas?.find(v => v.vendedor_id === vendedor.id)
      const totalVendas = vendasVendedor?.total_vendas || 0

      let nivelAtingido: NivelMeta | null = null
      const niveisAtingidos: NivelMeta[] = []

      for (const meta of metas || []) {
        if (totalVendas >= meta.valor) {
          niveisAtingidos.push(meta.nivel as NivelMeta)
          if (!nivelAtingido) nivelAtingido = meta.nivel as NivelMeta
        }
      }

      const configNivel = config.find(c => c.nivel === nivelAtingido)
      const bonusPercentual = configNivel ? totalVendas * (configNivel.percentual_bonus / 100) : 0
      const bonusValor = configNivel?.valor_fixo || 0
      const bonusTotal = bonusPercentual + bonusValor
      const salarioFixo = vendedor.salario_fixo || 0

      resultado.push({
        vendedor_id: vendedor.id,
        vendedor_nome: vendedor.nome,
        ano, mes,
        total_vendas: totalVendas,
        total_produtos: vendasVendedor?.total_produtos || 0,
        total_acessorios: vendasVendedor?.total_acessorios || 0,
        nivel_atingido: nivelAtingido,
        niveis_atingidos: niveisAtingidos,
        salario_fixo: salarioFixo,
        bonus_percentual: bonusPercentual,
        bonus_valor: bonusValor,
        bonus_total: bonusTotal,
        deducoes: 0,
        total_a_receber: salarioFixo + bonusTotal
      })
    }

    loading.value = false
    return resultado.sort((a, b) => b.total_vendas - a.total_vendas)
  }

  const salvarHistoricoBonificacao = async (bonificacoes: BonificacaoVendedor[]): Promise<boolean> => {
    const registros = bonificacoes.map(b => ({
      vendedor_id: b.vendedor_id,
      ano: b.ano,
      mes: b.mes,
      total_vendas: b.total_vendas,
      nivel_atingido: b.nivel_atingido,
      salario_fixo: b.salario_fixo,
      bonus_percentual: b.bonus_percentual,
      bonus_valor: b.bonus_valor,
      bonus_total: b.bonus_total,
      total_a_receber: b.total_a_receber
    }))

    const { error: err } = await supabase
      .from('bonificacao_historico')
      .upsert(registros, { onConflict: 'vendedor_id,ano,mes' })

    if (err) { error.value = err.message; return false }
    return true
  }

  const formatarMoeda = (valor: number) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  return {
    loading: readonly(loading),
    error: readonly(error),
    getConfiguracao,
    atualizarConfiguracao,
    calcularBonificacaoEquipe,
    salvarHistoricoBonificacao,
    formatarMoeda
  }
}
