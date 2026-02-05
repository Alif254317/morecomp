<template>
  <form @submit.prevent="salvar" class="space-y-6">
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium mb-1">Mês</label>
        <BaseSelect
          :model-value="String(form.mes)"
          :options="meses"
          @update:model-value="form.mes = Number($event)"
        />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Ano</label>
        <BaseSelect
          :model-value="String(form.ano)"
          :options="anos"
          @update:model-value="form.ano = Number($event)"
        />
      </div>
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Nível da Meta</label>
      <div class="grid grid-cols-4 gap-2">
        <button v-for="nivel in NIVEIS_META" :key="nivel.id" type="button"
          class="p-3 rounded-lg border-2 transition-all text-center"
          :class="form.nivel === nivel.id ? 'border-primary bg-primary/10' : 'border-slate-200 hover:border-primary/50'"
          @click="form.nivel = nivel.id">
          <div class="text-2xl mb-1">{{ getNivelIcone(nivel.id) }}</div>
          <p class="font-medium text-sm">{{ nivel.label }}</p>
        </button>
      </div>
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Tipo de Meta</label>
      <BaseSelect
        :model-value="form.tipo"
        :options="tiposOptions"
        @update:model-value="form.tipo = $event as any"
      />
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Valor da Meta (R$)</label>
      <BaseInput
        :model-value="valorFormatado"
        type="text"
        placeholder="0,00"
        @update:model-value="valorFormatado = $event"
        @blur="formatarValor"
      />
    </div>

    <div class="flex items-center gap-3">
      <input v-model="form.ativo" type="checkbox" id="ativo" class="w-4 h-4 rounded" />
      <label for="ativo" class="text-sm">Meta ativa</label>
    </div>

    <div class="flex justify-end gap-3 pt-4 border-t">
      <BaseButton type="button" variant="ghost" @click="$emit('cancelar')">Cancelar</BaseButton>
      <BaseButton type="submit" variant="primary">{{ editando ? 'Salvar' : 'Criar' }}</BaseButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import BaseSelect from '~/components/BaseSelect.vue'
import BaseInput from '~/components/BaseInput.vue'
import BaseButton from '~/components/BaseButton.vue'
import type { MetaMensal, MetaMensalForm, NivelMeta } from '~/types/metas'
import { NIVEIS_META, TIPOS_META } from '~/types/metas'

interface Props { meta?: MetaMensal }
const props = defineProps<Props>()
const emit = defineEmits<{ 'salvar': [MetaMensalForm], 'cancelar': [] }>()

const editando = computed(() => !!props.meta?.id)
const hoje = new Date()

const form = reactive<MetaMensalForm>({
  ano: props.meta?.ano || hoje.getFullYear(),
  mes: props.meta?.mes || hoje.getMonth() + 1,
  nivel: props.meta?.nivel || 'META_1',
  valor: props.meta?.valor || 0,
  tipo: props.meta?.tipo || 'geral',
  ativo: props.meta?.ativo ?? true
})

const meses = Array.from({ length: 12 }, (_, i) => ({
  value: String(i + 1),
  label: new Date(2000, i).toLocaleDateString('pt-BR', { month: 'long' })
}))

const anos = Array.from({ length: 3 }, (_, i) => ({
  value: String(hoje.getFullYear() + i - 1),
  label: String(hoje.getFullYear() + i - 1)
}))

const tiposOptions = TIPOS_META.map(t => ({ value: t.id, label: t.label }))

const valorFormatado = ref(props.meta?.valor?.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) || '')
const formatarValor = () => {
  form.valor = parseFloat(valorFormatado.value.replace(/\./g, '').replace(',', '.')) || 0
  valorFormatado.value = form.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })
}

const getNivelIcone = (nivel: NivelMeta) => ({ META_1: '🥉', META_2: '🥈', META_3: '🥇', SUPER_META: '🏆' }[nivel] || '🎯')
const salvar = () => { formatarValor(); emit('salvar', { ...form }) }

watch(() => props.meta, (m) => {
  if (m) { Object.assign(form, m); valorFormatado.value = m.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }
}, { immediate: true })
</script>
