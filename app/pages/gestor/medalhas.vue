<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">Medalhas e Conquistas</h1>
        <p class="text-slate-500 mt-1">Gerencie o sistema de conquistas</p>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div v-for="medalha in medalhas" :key="medalha.id" class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
        <div class="flex items-center gap-3">
          <div class="text-4xl">{{ medalha.icone }}</div>
          <div>
            <h3 class="font-semibold">{{ medalha.nome }}</h3>
            <p class="text-sm text-slate-500">{{ medalha.descricao }}</p>
          </div>
        </div>
        <div class="mt-4 flex items-center justify-between">
          <BaseBadge>{{ medalha.tipo }}</BaseBadge>
          <span class="text-sm text-slate-500">{{ getConquistadores(medalha.id) }} conquistaram</span>
        </div>
      </div>
    </div>

    <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
      <h3 class="font-semibold mb-4">Ranking de Conquistas</h3>
      <div class="space-y-3">
        <div v-for="(v, i) in rankingConquistas" :key="v.id" class="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
          <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold" :class="i < 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-200'">
            {{ i + 1 }}º
          </div>
          <div class="flex-1 font-medium">{{ v.nome }}</div>
          <div class="flex gap-1">
            <span v-for="m in v.medalhas.slice(0, 5)" :key="m" class="text-lg">{{ getMedalhaIcone(m) }}</span>
          </div>
          <div class="font-bold text-primary">{{ v.medalhas.length }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useSupabaseClient } from '#imports'
import BaseBadge from '~/components/BaseBadge.vue'
import type { Medalha } from '~/types/metas'

definePageMeta({ layout: 'default', middleware: ['role'] })

const supabase = useSupabaseClient()
const medalhas = ref<Medalha[]>([])
const medalhasVendedores = ref<any[]>([])

onMounted(async () => {
  const { data: m } = await supabase.from('medalhas').select('*').order('tipo')
  medalhas.value = m || []
  const { data: mv } = await supabase.from('medalhas_vendedor').select('*, vendedores(nome)')
  medalhasVendedores.value = mv || []
})

const rankingConquistas = computed(() => {
  const map = new Map<number, { id: number; nome: string; medalhas: string[] }>()
  for (const mv of medalhasVendedores.value) {
    if (!map.has(mv.vendedor_id)) map.set(mv.vendedor_id, { id: mv.vendedor_id, nome: mv.vendedores?.nome || 'N/A', medalhas: [] })
    map.get(mv.vendedor_id)!.medalhas.push(mv.medalha_id)
  }
  return Array.from(map.values()).sort((a, b) => b.medalhas.length - a.medalhas.length)
})

const getConquistadores = (id: string) => medalhasVendedores.value.filter(mv => mv.medalha_id === id).length
const getMedalhaIcone = (id: string) => medalhas.value.find(m => m.id === id)?.icone || '🏅'
</script>
