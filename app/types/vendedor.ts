// ============================================
// TYPES: Dashboard do Vendedor
// ============================================

export interface VendedorPerfil {
  id: number
  nome: string
  email?: string
  avatar?: string
  role: 'vendedor' | 'gestor' | 'admin'
  dataEntrada?: string
  ativo: boolean
}

export interface VendedorKpiPessoal {
  totalVendido: number
  projecaoMes: number
  diasRestantes: number
  produtos: number
  produtosQtd: number
  acessorios: number
  acessoriosQtd: number
  taxaAcessorios: number
  variacaoMesAnterior: number
}

export interface MiniRankingItem {
  posicao: number
  id: number
  nome: string
  totalVendas: number
  diferenca: number
  isCurrentUser: boolean
}

export interface MetricasPessoais {
  // Metas
  proximaMeta: string
  proximaMetaValor: number
  atingimentoMeta: number
  faltaParaMeta: number

  // Consistência
  diasAtivos: number
  diasNoMes: number
  consistencia: number

  // Ticket
  ticketMedio: number
  ticketMedioEquipe: number
  vsEquipe: number

  // Participação
  participacao: number

  // Extras
  acessorioPorProduto: number
  melhorDia: string
  streak: number
  recorde: number
  crescimento: number
}

export interface Conquista {
  id: string
  nome: string
  descricao: string
  icone: string
  conquistada: boolean
  dataConquista?: string
  progresso?: number
  meta?: number
}

export interface NivelMensal {
  mes: string
  nivel: string
  cor: string
}

export interface HistoricoVendedor {
  total12m: number
  mediaMensal: number
  mediaDiaria: number
  variabilidade: number
  melhorMes: { mes: string; valor: number }
  menorMes: { mes: string; valor: number }
  mesesEmAlta: number
  projecao3m: number
  crescimentoComposto: number
  posicaoAcumulada: number
  participacaoMedia: number
  evolucao: EvolucaoVendedor[]
  comparativoTop3: ComparativoTop3[]
  historicoNiveis: NivelMensal[]
}

export interface EvolucaoVendedor {
  mes: string
  mesFormatado: string
  total: number
  produtos: number
  acessorios: number
  ranking: number
  nivel?: string
}

export interface ComparativoTop3 {
  mes: string
  voce: number
  top1: number
  top2: number
  top3: number
}

export interface DashboardVendedorData {
  perfil: VendedorPerfil
  kpis: VendedorKpiPessoal
  miniRanking: MiniRankingItem[]
  metricas: MetricasPessoais
  conquistas: Conquista[]
  evolucaoSemanal: { dia: string; valor: number }[]
  evolucaoMensal: { mes: string; valor: number }[]
}
