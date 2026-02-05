// ============================================
// MIDDLEWARE: Verificação de Role
// ============================================

import { useSupabaseUser, useSupabaseClient, navigateTo, useState, defineNuxtRouteMiddleware } from '#imports'

export default defineNuxtRouteMiddleware(async (to) => {
  const user = useSupabaseUser()
  const supabase = useSupabaseClient()

  // Rotas públicas
  if (['/login', '/confirm'].includes(to.path)) {
    return
  }

  // Não logado
  if (!user.value) {
    return navigateTo('/login')
  }

  // Buscar role do usuário
  const { data: vendedor } = await supabase
    .from('vendedores')
    .select('role')
    .eq('user_id', user.value.id)
    .single()

  const role = vendedor?.role || 'vendedor'

  // Rotas de gestor
  if (to.path.startsWith('/gestor') && role === 'vendedor') {
    return navigateTo('/vendedor')
  }

  // Guardar role no estado
  useState('userRole', () => role)
})
