<template>
  <TemplateList
    title="Analitik & Ringkasan Keuangan"
    description="Visualisasi statistik pemasukan, pengeluaran, dan kas desa terkini"
  >
    <template #actions>
      <Button
        v-if="authStore.hasPermission('report:export')"
        label="Cetak Laporan"
        icon="pi pi-print"
        severity="secondary"
        @click="isPrintDialogOpen = true"
      />
    </template>

    <div class="space-y-6">
      <!-- Modular Stats Section -->
      <StatsCards />

      <!-- Chart Analytics Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Monthly Bar Chart -->
        <MonthlyCashFlowChart
          :transactions="financeStore.transactions"
          class="lg:col-span-2"
        />

        <!-- Kategori Doughnut Chart -->
        <FinanceCategoryChart :transactions="financeStore.transactions" />
      </div>

      <!-- Quick Stats Summary Table -->
      <DashboardSummaryStats
        :total-warga="totalWargaCount"
        :active-warga="activeWargaCount"
        :total-pemasukan="financeStore.totalPemasukan"
        :total-pengeluaran="financeStore.totalPengeluaran"
        :last-mutation="financeStore.transactions[0] || null"
      />
    </div>
  </TemplateList>

  <!-- Print Dialog -->
  <PrintReportDialog v-model="isPrintDialogOpen" @print="handlePrint" />
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/modules/auth/stores/auth'
import { useFinanceStore } from '@/modules/finance-old/stores/finance.ts'
import { useWargaStore } from '@/modules/warga/stores'

import Button from 'primevue/button'
import TemplateList from '@/components/TemplateList.vue'
import StatsCards from '@/modules/finance-old/components/StatsCards.vue'

import MonthlyCashFlowChart from '../components/MonthlyCashFlowChart.vue'
import FinanceCategoryChart from '../components/FinanceCategoryChart.vue'
import DashboardSummaryStats from '../components/DashboardSummaryStats.vue'
import PrintReportDialog from '../components/PrintReportDialog.vue'

const authStore = useAuthStore()
const financeStore = useFinanceStore()
const wargaStore = useWargaStore()
const router = useRouter()

const isPrintDialogOpen = ref(false)

onMounted(() => {
  financeStore.fetchTransactions()
  financeStore.fetchStats()
  wargaStore.fetchWarga()
})

const handlePrint = ({ month, year }: { month: number; year: number }) => {
  router.push({
    path: '/dashboard/print-report',
    query: { month, year },
  })
}

const totalWargaCount = computed(() => wargaStore.wargaList.length)
const activeWargaCount = computed(
  () => wargaStore.wargaList.filter((w) => w.isActive).length,
)
</script>
