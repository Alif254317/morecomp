// ============================================
// EDGE FUNCTION: Sync Vendas da API Fone Ninja
// ============================================

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const FONE_NINJA_API = Deno.env.get('FONE_NINJA_API_URL') || 'http://localhost:8001'
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
const SUPABASE_SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

serve(async (_req) => {
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY)

    // Buscar última sincronização
    const { data: lastSync } = await supabase
      .from('vendas_cache')
      .select('data_venda')
      .order('data_venda', { ascending: false })
      .limit(1)
      .single()

    const dataInicio = lastSync?.data_venda
      ? new Date(lastSync.data_venda).toISOString().split('T')[0]
      : '2024-01-01'

    // Buscar vendas da API
    const response = await fetch(
      `${FONE_NINJA_API}/vendas?data_inicio=${dataInicio}&size=1000`
    )

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }

    const { items: vendas } = await response.json()

    if (!vendas?.length) {
      return new Response(
        JSON.stringify({ message: 'Nenhuma venda nova', synced: 0 }),
        { headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Transformar e inserir
    const records = vendas.map((v: any) => ({
      id: v.id,
      data_venda: v.data_venda,
      vendedor_id: v.vendedor.id,
      vendedor_nome: v.vendedor.nome,
      cliente_nome: v.cliente?.nome,
      valor_total: v.valor_total,
      valor_desconto: v.valor_desconto || 0,
      valor_liquido: v.valor_liquido,
      valor_produtos: calcularValorProdutos(v.itens),
      valor_acessorios: calcularValorAcessorios(v.itens),
      qtd_itens: v.itens?.length || 0,
      forma_pagamento: v.forma_pagamento,
      parcelas: v.parcelas || 1,
      status: v.status,
      updated_at: new Date().toISOString(),
    }))

    const { error } = await supabase
      .from('vendas_cache')
      .upsert(records, { onConflict: 'id' })

    if (error) throw error

    return new Response(
      JSON.stringify({
        message: 'Sync concluído',
        synced: records.length,
        lastDate: records[records.length - 1]?.data_venda
      }),
      { headers: { 'Content-Type': 'application/json' } }
    )

  } catch (err: any) {
    console.error('Sync error:', err)
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
})

// Helpers
function calcularValorProdutos(itens: any[]): number {
  if (!itens) return 0
  return itens
    .filter((i: any) => !isAcessorio(i))
    .reduce((acc: number, i: any) => acc + (i.valor_total || 0), 0)
}

function calcularValorAcessorios(itens: any[]): number {
  if (!itens) return 0
  return itens
    .filter((i: any) => isAcessorio(i))
    .reduce((acc: number, i: any) => acc + (i.valor_total || 0), 0)
}

function isAcessorio(item: any): boolean {
  const categorias = ['acessorio', 'capa', 'pelicula', 'carregador', 'fone', 'cabo']
  return categorias.some(c => item.categoria?.toLowerCase().includes(c))
}
