// ============================================
// COMPOSABLE: useVendas
// Lógica de negócio e agregações de vendas
// ============================================

import type { Venda, VendaItem } from '~/types/fone-ninja'

export interface VendedorStats {
  id: number
  nome: string
  totalVendas: number
  qtdVendas: number
  ticketMedio: number
  produtos: number
  acessorios: number
  taxaAcessorios: number
  ranking: number
}

export interface MetaProgress {
  nivel: string
  valor: number
  atingido: number
  percentual: number
  faltam: number
}

export const useVendas = () => {

  // --- Agregar vendas por vendedor ---
  const agruparPorVendedor = (vendas: Venda[]): VendedorStats[] => {
    const map = new Map<number, VendedorStats>()

    for (const venda of vendas) {
      const id = venda.vendedor.id
      const stats = map.get(id) || {
        id,
        nome: venda.vendedor.nome,
        totalVendas: 0,
        qtdVendas: 0,
        ticketMedio: 0,
        produtos: 0,
        acessorios: 0,
        taxaAcessorios: 0,
        ranking: 0,
      }

      stats.totalVendas += venda.valor_liquido
      stats.qtdVendas += 1

      // Separar produtos vs acessórios
      for (const item of venda.itens) {
        if (isAcessorio(item)) {
          stats.acessorios += item.valor_total
        } else {
          stats.produtos += item.valor_total
        }
      }

      map.set(id, stats)
    }

    // Calcular métricas derivadas e ranking
    const result = Array.from(map.values())
      .map(s => ({
        ...s,
        ticketMedio: s.qtdVendas ? s.totalVendas / s.qtdVendas : 0,
        taxaAcessorios: s.produtos ? (s.acessorios / s.produtos) * 100 : 0,
      }))
      .sort((a, b) => b.totalVendas - a.totalVendas)
      .map((s, i) => ({ ...s, ranking: i + 1 }))

    return result
  }

  // --- Verificar se item é acessório ---
  const isAcessorio = (item: VendaItem): boolean => {
    const categoriasAcessorio = [
      'acessorio', 'acessórios', 'capa', 'pelicula',
      'carregador', 'fone', 'cabo'
    ]
    return categoriasAcessorio.some(c =>
      item.categoria?.toLowerCase().includes(c)
    )
  }

  // --- Calcular progresso de metas ---
  const calcularProgressoMetas = (
    totalVendas: number,
    metas: { nivel: string; valor: number }[]
  ): MetaProgress[] => {
    return metas.map(meta => ({
      nivel: meta.nivel,
      valor: meta.valor,
      atingido: Math.min(totalVendas, meta.valor),
      percentual: Math.min((totalVendas / meta.valor) * 100, 100),
      faltam: Math.max(meta.valor - totalVendas, 0),
    }))
  }

  // --- Evolução mensal ---
  const calcularEvolucaoMensal = (vendas: Venda[]) => {
    const map = new Map<string, number>()

    for (const venda of vendas) {
      const mes = venda.data_venda.substring(0, 7) // YYYY-MM
      map.set(mes, (map.get(mes) || 0) + venda.valor_liquido)
    }

    return Array.from(map.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([mes, valor]) => ({ mes, valor }))
  }

  // --- Formatar valores BR ---
  const formatarMoeda = (valor: number): string =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const formatarPercentual = (valor: number): string =>
    `${valor.toFixed(1)}%`

  return {
    agruparPorVendedor,
    calcularProgressoMetas,
    calcularEvolucaoMensal,
    formatarMoeda,
    formatarPercentual,
  }
}
