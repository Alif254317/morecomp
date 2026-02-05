// ============================================
// COMPOSABLE: useFoneNinja
// ============================================

import { ref, readonly } from 'vue'
import type {
  Venda,
  EstoqueItem,
  Produto,
  PaginatedResponse,
  VendasFilter,
  EstoqueFilter
} from '~/types/fone-ninja'

const API_BASE = 'http://localhost:8001'

export const useFoneNinja = () => {
  const loading = ref(false)
  const error = ref<string | null>(null)

  // --- Helper de fetch ---
  const fetchApi = async <T>(
    endpoint: string,
    params?: Record<string, any>
  ): Promise<T> => {
    loading.value = true
    error.value = null

    try {
      const query = params
        ? '?' + new URLSearchParams(params as any).toString()
        : ''

      const response = await $fetch<T>(`${API_BASE}${endpoint}${query}`)
      return response
    } catch (e: any) {
      error.value = e.message || 'Erro ao buscar dados'
      throw e
    } finally {
      loading.value = false
    }
  }

  // --- Vendas ---
  const getVendas = (filters?: VendasFilter) =>
    fetchApi<PaginatedResponse<Venda>>('/vendas', filters)

  const getVendasPorVendedor = (vendedorId: number, filters?: VendasFilter) =>
    fetchApi<PaginatedResponse<Venda>>('/vendas', {
      ...filters,
      vendedor_id: vendedorId
    })

  // --- Estoque ---
  const getEstoque = (filters?: EstoqueFilter) =>
    fetchApi<PaginatedResponse<EstoqueItem>>('/estoque', filters)

  // --- Produtos ---
  const getProdutos = (params?: { categoria?: string }) =>
    fetchApi<PaginatedResponse<Produto>>('/produtos-refactored', params)

  // --- Aggregations (calculados no frontend por enquanto) ---
  const calcularTotalVendas = (vendas: Venda[]) =>
    vendas.reduce((acc, v) => acc + v.valor_liquido, 0)

  const calcularTicketMedio = (vendas: Venda[]) =>
    vendas.length ? calcularTotalVendas(vendas) / vendas.length : 0

  return {
    // State
    loading: readonly(loading),
    error: readonly(error),

    // Vendas
    getVendas,
    getVendasPorVendedor,

    // Estoque
    getEstoque,

    // Produtos
    getProdutos,

    // Utils
    calcularTotalVendas,
    calcularTicketMedio,
  }
}
