// ============================================
// COMPOSABLE: useSupabaseVendas
// Busca dados do cache Supabase (não da API direta)
// ============================================

import { ref, readonly } from 'vue'
import { useSupabaseClient } from '#imports'

export interface VendaCache {
  id: number
  data_venda: string
  vendedor_id: number
  vendedor_nome: string
  cliente_nome: string | null
  valor_total: number
  valor_liquido: number
  valor_produtos: number
  valor_acessorios: number
  qtd_itens: number
  status: string
}

export interface VendedorMesView {
  vendedor_id: number
  vendedor_nome: string
  mes: string
  qtd_vendas: number
  total_vendas: number
  total_produtos: number
  total_acessorios: number
  ticket_medio: number
  taxa_acessorios: number
}

export interface Meta {
  id: number
  nivel: string
  valor: number
  tipo: string
}

export const useSupabaseVendas = () => {
  const supabase = useSupabaseClient()
  const loading = ref(false)
  const error = ref<string | null>(null)

  // --- Vendas do mês atual ---
  const getVendasMesAtual = async () => {
    loading.value = true
    const inicioMes = new Date()
    inicioMes.setDate(1)
    inicioMes.setHours(0, 0, 0, 0)

    const { data, error: err } = await supabase
      .from('vendas_cache')
      .select('*')
      .gte('data_venda', inicioMes.toISOString())
      .eq('status', 'concluida')
      .order('data_venda', { ascending: false })

    loading.value = false
    if (err) {
      error.value = err.message
      return []
    }
    return data as VendaCache[]
  }

  // --- Agregado por vendedor/mês (view) ---
  const getVendasPorVendedorMes = async (ano: number, mes: number) => {
    const { data, error: err } = await supabase
      .from('vendas_por_vendedor_mes')
      .select('*')
      .gte('mes', `${ano}-${String(mes).padStart(2, '0')}-01`)
      .lt('mes', `${ano}-${String(mes + 1).padStart(2, '0')}-01`)

    if (err) {
      error.value = err.message
      return []
    }
    return data as VendedorMesView[]
  }

  // --- Metas do mês ---
  const getMetasMes = async (ano: number, mes: number) => {
    const { data, error: err } = await supabase
      .from('metas_mensais')
      .select('*')
      .eq('ano', ano)
      .eq('mes', mes)
      .eq('ativo', true)
      .order('valor', { ascending: true })

    if (err) {
      error.value = err.message
      return []
    }
    return data as Meta[]
  }

  // --- Totais agregados ---
  const getTotaisMes = async (ano: number, mes: number) => {
    const vendedores = await getVendasPorVendedorMes(ano, mes)

    const totalVendas = vendedores.reduce((acc, v) => acc + v.total_vendas, 0)
    const totalProdutos = vendedores.reduce((acc, v) => acc + v.total_produtos, 0)
    const totalAcessorios = vendedores.reduce((acc, v) => acc + v.total_acessorios, 0)
    const qtdVendas = vendedores.reduce((acc, v) => acc + v.qtd_vendas, 0)

    return {
      totalVendas,
      totalProdutos,
      totalAcessorios,
      qtdVendas,
      ticketMedio: qtdVendas ? totalVendas / qtdVendas : 0,
      taxaAcessorios: totalProdutos ? (totalAcessorios / totalProdutos) * 100 : 0,
      qtdVendedores: vendedores.length,
    }
  }

  return {
    loading: readonly(loading),
    error: readonly(error),
    getVendasMesAtual,
    getVendasPorVendedorMes,
    getMetasMes,
    getTotaisMes,
  }
}
