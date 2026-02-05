<template>
  <div class="bg-white dark:bg-surface-dark rounded-xl p-6 shadow-soft">
    <div class="flex items-center justify-between mb-4">
      <SectionHeader
        title="Conquistas"
        :icon="TrophyIcon"
      />
      <span class="text-sm text-slate-500">
        {{ conquistadas }}/{{ conquistas.length }}
      </span>
    </div>

    <div class="flex flex-wrap gap-3">
      <div
        v-for="conquista in conquistas"
        :key="conquista.id"
        class="relative group"
      >
        <!-- Ícone da conquista -->
        <div
          class="w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all"
          :class="conquista.conquistada
            ? 'bg-primary/10 shadow-md'
            : 'bg-slate-100 dark:bg-slate-800 opacity-40 grayscale'"
        >
          {{ conquista.icone }}
        </div>

        <!-- Tooltip -->
        <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
          <div class="bg-slate-800 text-white text-xs rounded px-3 py-2 whitespace-nowrap">
            <p class="font-medium">{{ conquista.nome }}</p>
            <p class="text-slate-300">{{ conquista.descricao }}</p>
            <p v-if="conquista.dataConquista" class="text-slate-400 mt-1">
              {{ new Date(conquista.dataConquista).toLocaleDateString('pt-BR') }}
            </p>
          </div>
        </div>

        <!-- Check de conquistado -->
        <div
          v-if="conquista.conquistada"
          class="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full flex items-center justify-center"
        >
          <BaseIcon :icon="CheckIcon" class="w-3 h-3 text-white" />
        </div>
      </div>
    </div>

    <!-- Próxima conquista -->
    <div
      v-if="proximaConquista"
      class="mt-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
    >
      <p class="text-xs text-slate-500 mb-1">Próxima conquista</p>
      <div class="flex items-center gap-2">
        <span class="text-xl">{{ proximaConquista.icone }}</span>
        <div>
          <p class="font-medium text-sm text-slate-900 dark:text-white">
            {{ proximaConquista.nome }}
          </p>
          <p class="text-xs text-slate-500">
            {{ proximaConquista.descricao }}
          </p>
        </div>
      </div>
      <ChartProgress
        v-if="proximaConquista.progresso !== undefined"
        :value="(proximaConquista.progresso / (proximaConquista.meta || 1)) * 100"
        color="blue"
        class="mt-2"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { TrophyIcon, CheckIcon } from '@heroicons/vue/24/outline'
import SectionHeader from '~/components/SectionHeader.vue'
import BaseIcon from '~/components/BaseIcon.vue'
import ChartProgress from '~/components/ChartProgress.vue'
import type { Conquista } from '~/types/vendedor'

interface Props {
  conquistas: Conquista[]
}

const props = defineProps<Props>()

const conquistadas = computed(() =>
  props.conquistas.filter(c => c.conquistada).length
)

const proximaConquista = computed(() =>
  props.conquistas.find(c => !c.conquistada)
)
</script>
