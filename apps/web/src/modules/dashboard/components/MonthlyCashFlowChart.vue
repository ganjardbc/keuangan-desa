<template>
  <div
    class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
  >
    <div>
      <h3 class="text-sm font-bold text-slate-900 mb-1">
        Tren Kas Bulanan ({{ new Date().getFullYear() }})
      </h3>
      <p class="text-[11px] text-slate-500 mb-4">
        Perbandingan total pemasukan dan pengeluaran warga per bulan.
      </p>
    </div>
    <div class="h-80 w-full">
      <Chart
        type="bar"
        :data="barChartData"
        :options="barChartOptions"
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

const months = [
  { value: 1, name: 'Januari' },
  { value: 2, name: 'Februari' },
  { value: 3, name: 'Maret' },
  { value: 4, name: 'April' },
  { value: 5, name: 'Mei' },
  { value: 6, name: 'Juni' },
  { value: 7, name: 'Juli' },
  { value: 8, name: 'Agustus' },
  { value: 9, name: 'September' },
  { value: 10, name: 'Oktober' },
  { value: 11, name: 'November' },
  { value: 12, name: 'Desember' },
]

const barChartData = computed(() => {
  const currentYear = new Date().getFullYear()
  const monthlyIn = Array(12).fill(0)
  const monthlyOut = Array(12).fill(0)

  props.transactions.forEach((t) => {
    if (!t.date) return
    const dateObj = new Date(t.date)
    if (dateObj.getFullYear() === currentYear) {
      const month = dateObj.getMonth()
      if (t.type.toLowerCase() === 'pemasukan') {
        monthlyIn[month] += t.amount
      } else {
        monthlyOut[month] += t.amount
      }
    }
  })

  return {
    labels: months.map((m) => m.name),
    datasets: [
      {
        label: 'Pemasukan',
        backgroundColor: '#8b5cf6',
        borderColor: '#8b5cf6',
        data: monthlyIn,
        borderRadius: 8,
      },
      {
        label: 'Pengeluaran',
        backgroundColor: '#f43f5e',
        borderColor: '#f43f5e',
        data: monthlyOut,
        borderRadius: 8,
      },
    ],
  }
})

const barChartOptions = {
  maintainAspectRatio: false,
  aspectRatio: 0.8,
  plugins: {
    legend: {
      labels: {
        color: '#475569',
        font: { family: 'Inter', weight: '600', size: 12 },
      },
    },
  },
  scales: {
    x: {
      ticks: { color: '#64748b', font: { family: 'Inter' } },
      grid: { display: false },
    },
    y: {
      ticks: { color: '#64748b', font: { family: 'Inter' } },
      grid: { color: '#f1f5f9' },
    },
  },
}
</script>
