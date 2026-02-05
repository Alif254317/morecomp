import { ref, readonly } from 'vue'
import { useSupabaseClient } from '#imports'
import type { MetaMensal, MetaMensalForm, ResumoMetas } from '~/types/metas'
import { NIVEIS_META, TIPOS_META } from '~/types/metas'

export const useMetas = () => {
  const supabase = useSupabaseClient()
  const loading = ref(false)
  const error = ref<string | null>(null)

  const getMetasMes = async (ano: number, mes: number): Promise<MetaMensal[]> => {
    loading.value = true
    const { data, error: err } = await supabase
      .from('metas_mensais')
      .select('*')
      .eq('ano', ano)
      .eq('mes', mes)
      .order('valor', { ascending: true })

    loading.value = false
    if (err) { error.value = err.message; return [] }
    return data as MetaMensal[]
  }

  const criarMeta = async (meta: MetaMensalForm): Promise<MetaMensal | null> => {
    loading.value = true
    const { data, error: err } = await supabase
      .from('metas_mensais')
      .insert(meta)
      .select()
      .single()

    loading.value = false
    if (err) { error.value = err.message; return null }
    return data as MetaMensal
  }

  const atualizarMeta = async (id: number, meta: Partial<MetaMensalForm>): Promise<boolean> => {
    loading.value = true
    const { error: err } = await supabase
      .from('metas_mensais')
      .update({ ...meta, updated_at: new Date().toISOString() })
      .eq('id', id)

    loading.value = false
    if (err) { error.value = err.message; return false }
    return true
  }

  const deletarMeta = async (id: number): Promise<boolean> => {
    loading.value = true
    const { error: err } = await supabase.from('metas_mensais').delete().eq('id', id)
    loading.value = false
    if (err) { error.value = err.message; return false }
    return true
  }

  const copiarMetasMesAnterior = async (ano: number, mes: number): Promise<boolean> => {
    let mesAnterior = mes - 1
    let anoAnterior = ano
    if (mesAnterior === 0) { mesAnterior = 12; anoAnterior = ano - 1 }

    const metasAnteriores = await getMetasMes(anoAnterior, mesAnterior)
    if (!metasAnteriores.length) {
      error.value = 'Nenhuma meta no mês anterior'
      return false
    }

    const novasMetas = metasAnteriores.map(m => ({
      ano, mes, nivel: m.nivel, valor: m.valor, tipo: m.tipo, ativo: true
    }))

    const { error: err } = await supabase
      .from('metas_mensais')
      .upsert(novasMetas, { onConflict: 'ano,mes,nivel' })

    if (err) { error.value = err.message; return false }
    return true
  }

  const getResumoMetas = async (ano: number, mes: number): Promise<ResumoMetas | null> => {
    const metas = await getMetasMes(ano, mes)
    const metaGeral = metas.find(m => m.nivel === 'META_1')?.valor || 0

    const { data: vendas } = await supabase
      .from('vendas_por_vendedor_mes')
      .select('total_vendas')
      .gte('mes', `${ano}-${String(mes).padStart(2, '0')}-01`)

    const totalVendas = vendas?.reduce((acc, v) => acc + v.total_vendas, 0) || 0
    const hoje = new Date()
    const fimMes = new Date(ano, mes, 0)
    const diasRestantes = Math.max(fimMes.getDate() - hoje.getDate(), 0)
    const projecao = hoje.getDate() > 0 ? (totalVendas / hoje.getDate()) * fimMes.getDate() : 0

    const niveis = metas.map(m => ({
      nivel: m.nivel,
      valor: m.valor,
      atingido: totalVendas >= m.valor,
      percentual: m.valor > 0 ? (totalVendas / m.valor) * 100 : 0
    }))

    return {
      mesAtual: { ano, mes, metaGeral, totalVendas, atingimento: metaGeral > 0 ? (totalVendas / metaGeral) * 100 : 0, diasRestantes, projecao },
      niveis
    }
  }

  return {
    loading: readonly(loading),
    error: readonly(error),
    getMetasMes,
    criarMeta,
    atualizarMeta,
    deletarMeta,
    copiarMetasMesAnterior,
    getResumoMetas,
    NIVEIS_META,
    TIPOS_META
  }
}
