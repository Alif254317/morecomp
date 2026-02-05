// ============================================
// FONE NINJA API TYPES
// ============================================

// --- Vendas ---
export interface Venda {
  id: number
  data_venda: string
  cliente: {
    nome: string
    cpf_cnpj?: string
    telefone?: string
  }
  vendedor: {
    id: number
    nome: string
    codigo?: string
  }
  itens: VendaItem[]
  valor_total: number
  valor_desconto: number
  valor_liquido: number
  forma_pagamento: string
  parcelas: number
  status: 'pendente' | 'concluida' | 'cancelada'
}

export interface VendaItem {
  produto_id: number
  produto_nome: string
  quantidade: number
  valor_unitario: number
  valor_total: number
  categoria?: string
  condicao?: 'novo' | 'seminovo'
}

// --- Estoque ---
export interface EstoqueItem {
  id: number
  produto_id: number
  produto_nome: string
  imei?: string
  serial?: string
  quantidade: number
  custo: number
  data_entrada: string
  dias_estoque: number
  localizacao?: string
  status: 'disponivel' | 'reservado' | 'vendido'
}

// --- Produtos ---
export interface Produto {
  id: number
  nome: string
  sku?: string
  categoria: string
  marca?: string
  modelo?: string
  preco_venda: number
  preco_custo: number
  ncm?: string
  ativo: boolean
}

// --- Paginação ---
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  size: number
  pages: number
}

// --- Filtros ---
export interface VendasFilter {
  data_inicio?: string
  data_fim?: string
  vendedor_id?: number
  status?: string
}

export interface EstoqueFilter {
  categoria?: string
  status?: string
  dias_minimo?: number
}
