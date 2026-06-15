<template>
  <div
    class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
  >
    <div>
      <h3 class="text-sm font-bold text-slate-900 mb-1">
        Porsi Kategori Keuangan
      </h3>
      <p class="text-[11px] text-slate-500 mb-4">
        Distribusi alokasi dana berdasarkan kategori transaksi.
      </p>
    </div>
    <div class="h-64 w-full flex items-center justify-center">
      <Chart
        type="doughnut"
        :data="doughnutChartData"
        :options="doughnutChartOptions"
        class="h-full w-full"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Chart from 'primevue/chart'

const props = defineProps<{
  transactions: any[]
}>()

const doughnutChartData = computed(() => {
  const categoryMap: { [key: string]: number } = {}

  props.transactions.forEach((t) => {
    const cat = t.category || 'Lain-lain'
    categoryMap[cat] = (categoryMap[cat] || 0) + t.amount
  })

  const labels = Object.keys(categoryMap)
  const data = Object.values(categoryMap)

  const colors = [
    '#6366f1',
    '#8b5cf6',
    '#ec4899',
    '#14b8a6',
    '#f59e0b',
    '#3b82f6',
    '#10b981',
  ]

  return {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors.slice(0, labels.length),
        hoverBackgroundColor: colors.slice(0, labels.length),
      },
    ],
  }
})

const doughnutChartOptions = {
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#475569',
        font: { family: 'Inter', weight: '500', size: 11 },
      },
    },
  },
}
</script>
