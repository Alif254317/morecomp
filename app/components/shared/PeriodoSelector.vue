<template>
  <div class="flex items-center gap-3">
    <BaseSelect
      :model-value="String(mes)"
      :options="meses"
      class="w-36"
      @update:model-value="$emit('update:mes', Number($event))"
    />
    <BaseSelect
      :model-value="String(ano)"
      :options="anos"
      class="w-24"
      @update:model-value="$emit('update:ano', Number($event))"
    />
    <BaseButton
      variant="ghost"
      size="sm"
      @click="irParaAtual"
    >
      <CalendarIcon class="w-4 h-4 mr-1" />
      Mês Atual
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
import { CalendarIcon } from '@heroicons/vue/24/outline'
import BaseSelect from '~/components/BaseSelect.vue'
import BaseButton from '~/components/BaseButton.vue'

interface Props {
  mes: number
  ano: number
}

defineProps<Props>()
const emit = defineEmits<{
  'update:mes': [value: number]
  'update:ano': [value: number]
}>()

const meses = [
  { value: '1', label: 'Janeiro' },
  { value: '2', label: 'Fevereiro' },
  { value: '3', label: 'Março' },
  { value: '4', label: 'Abril' },
  { value: '5', label: 'Maio' },
  { value: '6', label: 'Junho' },
  { value: '7', label: 'Julho' },
  { value: '8', label: 'Agosto' },
  { value: '9', label: 'Setembro' },
  { value: '10', label: 'Outubro' },
  { value: '11', label: 'Novembro' },
  { value: '12', label: 'Dezembro' },
]

const anoAtual = new Date().getFullYear()
const anos = Array.from({ length: 5 }, (_, i) => ({
  value: String(anoAtual - i),
  label: String(anoAtual - i)
}))

const irParaAtual = () => {
  emit('update:mes', new Date().getMonth() + 1)
  emit('update:ano', new Date().getFullYear())
}
</script>
