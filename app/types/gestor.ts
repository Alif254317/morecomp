// ============================================
// TYPES: Dashboard do Gestor
// ============================================

export interface GestorKpi {
  titulo: string
  valor: string
  subtitulo?: string
  variante: 'blue' | 'orange' | 'yellow' | 'red'
  icone: string
  trend?: string
  trendPositivo?: boolean
}

export interface GapAnalysis {
  progressoAtual: number
  ondeDeveria: number
  ondeEsta: number
  gap: number
  gapPercentual: number
  diasRestantes: number
  diasUteis: number
  acimaMeta: boolean
}

export interface VendedorRanking {
  posicao: number
  id: number
  nome: string
  totalVendas: number
  qtdVendas: number
  ticketMedio: number
  produtos: number
  acessorios: number
  taxaAcessorios: number
  participacao: number
  metaAtingida: boolean
}

export interface EvolucaoMensal {
  mes: string
  mesFormatado: string
  total: number
  produtos: number
  acessorios: number
  meta?: number
  atingimento?: number
}

export interface DashboardGestorData {
  // Totais
  totalVendas: number
  totalProdutos: number
  totalAcessorios: number
  qtdVendas: number
  ticketMedio: number
  taxaAcessorios: number

  // Equipe
  qtdVendedores: number
  vendedoresAtivos: number

  // Meta
  metaAtual: number
  metaNivel: string
  atingimentoMeta: number

  // Análise
  gap: GapAnalysis

  // Ranking
  ranking: VendedorRanking[]

  // Evolução
  evolucao: EvolucaoMensal[]
}

export interface FiltrosPeriodo {
  ano: number
  mes: number
}
