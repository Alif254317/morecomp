// ============================================
// TYPES: Gestão de Metas
// ============================================

export type NivelMeta = 'META_1' | 'META_2' | 'META_3' | 'SUPER_META'

export const NIVEIS_META: { id: NivelMeta; label: string; ordem: number }[] = [
  { id: 'META_1', label: 'Meta 1', ordem: 1 },
  { id: 'META_2', label: 'Meta 2', ordem: 2 },
  { id: 'META_3', label: 'Meta 3', ordem: 3 },
  { id: 'SUPER_META', label: 'Super Meta', ordem: 4 },
]

export type TipoMeta = 'geral' | 'produtos' | 'acessorios'

export const TIPOS_META: { id: TipoMeta; label: string }[] = [
  { id: 'geral', label: 'Geral (Total)' },
  { id: 'produtos', label: 'Produtos' },
  { id: 'acessorios', label: 'Acessórios' },
]

export interface MetaMensal {
  id: number
  ano: number
  mes: number
  nivel: NivelMeta
  valor: number
  tipo: TipoMeta
  ativo: boolean
  created_at: string
  updated_at?: string
}

export interface MetaMensalForm {
  ano: number
  mes: number
  nivel: NivelMeta
  valor: number
  tipo: TipoMeta
  ativo: boolean
}

export interface ConfiguracaoBonificacao {
  id: number
  nivel: NivelMeta
  percentual_bonus: number
  valor_fixo: number
  acumulativo: boolean
  ativo: boolean
}

export interface BonificacaoVendedor {
  vendedor_id: number
  vendedor_nome: string
  ano: number
  mes: number
  total_vendas: number
  total_produtos: number
  total_acessorios: number
  nivel_atingido: NivelMeta | null
  niveis_atingidos: NivelMeta[]
  salario_fixo: number
  bonus_percentual: number
  bonus_valor: number
  bonus_total: number
  deducoes: number
  total_a_receber: number
}

export type TipoMedalha =
  | 'meta_atingida'
  | 'top_ranking'
  | 'consistencia'
  | 'crescimento'
  | 'acessorios'
  | 'especial'

export interface Medalha {
  id: string
  nome: string
  descricao: string
  icone: string
  tipo: TipoMedalha
  criterio: MedalhaCriterio
  ativo: boolean
}

export interface MedalhaCriterio {
  tipo: 'nivel_meta' | 'ranking' | 'dias_consecutivos' | 'taxa_acessorios' | 'crescimento' | 'manual'
  valor?: number
  nivel?: NivelMeta
  posicao?: number
}

export interface ResumoMetas {
  mesAtual: {
    ano: number
    mes: number
    metaGeral: number
    totalVendas: number
    atingimento: number
    diasRestantes: number
    projecao: number
  }
  niveis: {
    nivel: NivelMeta
    valor: number
    atingido: boolean
    percentual: number
  }[]
}
