<template>
  <div id="teste-page" class="min-h-screen bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 p-8 lg:p-12 max-w-7xl mx-auto space-y-16">

    <!-- Header -->
    <section id="teste-header" class="space-y-4">
      <span class="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary dark:text-blue-300 text-xs font-bold uppercase tracking-wide">
        Design System v1.0
      </span>
      <h1 class="text-4xl font-bold text-slate-900 dark:text-white font-display">
        Biblioteca de Componentes
      </h1>
      <p class="text-lg text-slate-600 dark:text-slate-400 max-w-3xl">
        Teste visual de todos os componentes do
        <span class="font-semibold text-primary dark:text-blue-400">Painel do Gestor</span>.
      </p>
    </section>

    <!-- Breadcrumbs -->
    <section id="teste-breadcrumbs" class="space-y-4">
      <SectionHeader :icon="MapPinIcon" title="Breadcrumbs" />
      <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark space-y-4">
        <AppBreadcrumb :items="breadcrumbItems" />
      </div>
    </section>

    <!-- Buttons -->
    <section id="teste-buttons" class="space-y-4">
      <SectionHeader :icon="CursorArrowRaysIcon" title="Buttons" />
      <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark space-y-6">
        <h3 class="text-sm font-semibold text-slate-500 uppercase tracking-wider">Variantes</h3>
        <div class="flex flex-wrap gap-4 items-center">
          <BaseButton variant="primary">Primary Action</BaseButton>
          <BaseButton variant="secondary" :icon="ArrowTrendingUpIcon">Dashboard</BaseButton>
          <BaseButton variant="ghost" :icon="ArrowRightStartOnRectangleIcon">Sair</BaseButton>
        </div>
        <h3 class="text-sm font-semibold text-slate-500 uppercase tracking-wider">Tamanhos</h3>
        <div class="flex flex-wrap gap-4 items-center">
          <BaseButton variant="primary" size="sm">Small</BaseButton>
          <BaseButton variant="primary" size="md">Medium</BaseButton>
          <BaseButton variant="primary" size="lg">Large</BaseButton>
        </div>
      </div>
    </section>

    <!-- Form Elements -->
    <section id="teste-forms" class="space-y-4">
      <SectionHeader :icon="DocumentTextIcon" title="Form Elements" />
      <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl">
          <div class="space-y-1">
            <label class="block text-xs font-medium text-slate-500">Search</label>
            <BaseInput :icon="MagnifyingGlassIcon" placeholder="Search metrics..." />
          </div>
          <div class="space-y-1">
            <label class="block text-xs font-medium text-slate-500">Period</label>
            <BaseInput :icon="CalendarIcon" model-value="01/02/2026 - 04/02/2026" />
          </div>
          <div class="space-y-1">
            <label class="block text-xs font-medium text-slate-500">Status</label>
            <BaseSelect v-model="selectedStatus" :options="statusOptions" />
          </div>
        </div>
      </div>
    </section>

    <!-- Badges -->
    <section id="teste-badges" class="space-y-4">
      <SectionHeader :icon="TagIcon" title="Badges" />
      <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
        <div class="flex flex-wrap gap-3">
          <BaseBadge variant="success">Completed</BaseBadge>
          <BaseBadge variant="warning">Pending</BaseBadge>
          <BaseBadge variant="error">Failed</BaseBadge>
          <BaseBadge variant="info">Info</BaseBadge>
        </div>
      </div>
    </section>

    <!-- Filter Chips -->
    <section id="teste-filters" class="space-y-4">
      <SectionHeader :icon="FunnelIcon" title="Filter Chips" />
      <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
        <span class="text-xs font-semibold text-slate-400 uppercase block mb-2">Active Filters:</span>
        <div class="flex flex-wrap gap-2 items-center">
          <FilterChip label="Status: Active" :active="true" />
          <FilterChip label="Role: Manager" />
          <button class="text-xs text-primary dark:text-blue-400 hover:underline px-2 cursor-pointer">Clear all</button>
        </div>
      </div>
    </section>

    <!-- KPI Cards -->
    <section id="teste-kpi" class="space-y-4">
      <SectionHeader :icon="Squares2X2Icon" title="KPI Summary Cards" />
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard
          title="Velocidade de Vendas"
          value="R$ 0/dia"
          subtitle="Baseado em 0 dias"
          :icon="BoltIcon"
          variant="orange"
          trend="-100.0% vs 7d"
          :trend-icon="ArrowTrendingDownIcon"
        />
        <KpiCard
          title="Projeção de Fechamento"
          value="R$ 0"
          subtitle="Meta: R$ 570.000"
          :icon="ArrowTrendingUpIcon"
          variant="yellow"
          trend="Abaixo da meta"
        />
        <KpiCard
          title="Ritmo Necessário"
          value="R$ 28.500/dia"
          subtitle="Para atingir a meta"
          :icon="RocketLaunchIcon"
          variant="red"
          trend="Acelerar vendas"
        />
        <KpiCard
          title="Dias Úteis Restantes"
          value="20"
          subtitle="Excluindo fins de semana"
          :icon="CalendarDaysIcon"
          variant="blue"
        />
      </div>
    </section>

    <!-- Charts -->
    <section id="teste-charts" class="space-y-4">
      <SectionHeader :icon="ChartBarIcon" title="Charts & Visuals" />
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ChartBar
          title="Weekly Trend"
          :data="[40, 65, 50, 75, 60, 90, 100]"
          badge="+12%"
          :badge-positive="true"
          start-label="Mon"
          end-label="Sun"
        />
        <ChartDonut
          title="Goal Completion"
          :percentage="75"
          subtitle="On track for Q3"
        />
        <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
          <h3 class="text-sm font-semibold text-slate-500 mb-4">Category Breakdown</h3>
          <div class="space-y-4">
            <ChartProgress label="Electronics" :percentage="65" color="indigo" />
            <ChartProgress label="Fashion" :percentage="24" color="purple" />
            <ChartProgress label="Home" :percentage="11" color="teal" />
          </div>
        </div>
      </div>
    </section>

    <!-- Data Table -->
    <section id="teste-table" class="space-y-4">
      <SectionHeader :icon="TableCellsIcon" title="Data Table" />
      <DataTable
        title="Recent Transactions"
        :columns="tableColumns"
        :rows="tableRows"
        :zebra="true"
      >
        <template #header-action>
          <button class="text-sm text-primary dark:text-blue-400 font-medium hover:underline cursor-pointer">
            View All
          </button>
        </template>
        <template #cell-status="{ value }">
          <BaseBadge :variant="getStatusVariant(value as string)">{{ value }}</BaseBadge>
        </template>
        <template #cell-actions>
          <button class="text-slate-400 hover:text-primary dark:hover:text-white cursor-pointer">
            <EllipsisVerticalIcon class="w-[18px] h-[18px]" />
          </button>
        </template>
      </DataTable>
    </section>

    <!-- Toast Notifications -->
    <section id="teste-toasts" class="space-y-4">
      <SectionHeader :icon="BellIcon" title="Toast Notifications" />
      <div class="space-y-4 max-w-xl">
        <ToastNotification
          variant="success"
          title="Success!"
          message="Your changes have been saved successfully."
        />
        <ToastNotification
          variant="warning"
          title="Warning"
          message="Your session is about to expire."
        />
        <ToastNotification
          variant="error"
          title="Error"
          message="Failed to connect to the database."
        />
      </div>
    </section>

    <!-- Modal -->
    <section id="teste-modal" class="space-y-4 pb-20">
      <SectionHeader :icon="ArrowTopRightOnSquareIcon" title="Modal Dialog" />
      <div class="bg-surface-light dark:bg-surface-dark p-6 rounded-xl border border-border-light dark:border-border-dark">
        <BaseButton variant="primary" @click="showModal = true">Open Modal</BaseButton>
      </div>
      <ModalDialog v-model="showModal" title="Export Data">
        <p class="text-sm text-slate-600 dark:text-slate-300">
          Are you sure you want to export the selected 24 items to CSV format?
        </p>
        <template #footer>
          <BaseButton variant="secondary" @click="showModal = false">Cancel</BaseButton>
          <BaseButton variant="primary" @click="showModal = false">Confirm Export</BaseButton>
        </template>
      </ModalDialog>
    </section>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Components
import AppBreadcrumb from '~/components/AppBreadcrumb.vue'
import BaseButton from '~/components/BaseButton.vue'
import BaseInput from '~/components/BaseInput.vue'
import BaseSelect from '~/components/BaseSelect.vue'
import BaseBadge from '~/components/BaseBadge.vue'
import FilterChip from '~/components/FilterChip.vue'
import KpiCard from '~/components/KpiCard.vue'
import ChartBar from '~/components/ChartBar.vue'
import ChartDonut from '~/components/ChartDonut.vue'
import ChartProgress from '~/components/ChartProgress.vue'
import DataTable from '~/components/DataTable.vue'
import ToastNotification from '~/components/ToastNotification.vue'
import ModalDialog from '~/components/ModalDialog.vue'
import SectionHeader from '~/components/SectionHeader.vue'

// Heroicons
import {
  MapPinIcon,
  CursorArrowRaysIcon,
  DocumentTextIcon,
  TagIcon,
  FunnelIcon,
  Squares2X2Icon,
  ChartBarIcon,
  TableCellsIcon,
  BellIcon,
  ArrowTopRightOnSquareIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ArrowRightStartOnRectangleIcon,
  MagnifyingGlassIcon,
  CalendarIcon,
  CalendarDaysIcon,
  BoltIcon,
  RocketLaunchIcon,
  HomeIcon,
  EllipsisVerticalIcon,
} from '@heroicons/vue/24/outline'

const showModal = ref(false)
const selectedStatus = ref('all')

const breadcrumbItems = [
  { label: 'Home', href: '#', icon: HomeIcon },
  { label: 'Analytics', href: '#' },
  { label: 'Sales Report' },
]

const statusOptions = [
  { label: 'Status: All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Pending', value: 'pending' },
  { label: 'Inactive', value: 'inactive' },
]

const tableColumns = [
  { key: 'id', label: 'Transaction ID', bold: true },
  { key: 'date', label: 'Date' },
  { key: 'status', label: 'Status' },
  { key: 'amount', label: 'Amount' },
  { key: 'actions', label: 'Actions', align: 'right' as const },
]

const tableRows = [
  { id: '#TR-3482', date: 'Oct 24, 2023', status: 'Completed', amount: '$420.00' },
  { id: '#TR-3483', date: 'Oct 23, 2023', status: 'Pending', amount: '$120.50' },
  { id: '#TR-3484', date: 'Oct 21, 2023', status: 'Failed', amount: '$2,300.00' },
]

function getStatusVariant(status: string): 'success' | 'warning' | 'error' | 'info' {
  const map: Record<string, 'success' | 'warning' | 'error' | 'info'> = {
    Completed: 'success',
    Pending: 'warning',
    Failed: 'error',
  }
  return map[status] || 'info'
}
</script>
