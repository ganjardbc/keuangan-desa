<template>
  <UiCard class="flex flex-col justify-between">
    <template #header>
      <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-1">
        Tren Kas Bulanan ({{ new Date().getFullYear() }})
      </h3>
      <p class="text-[11px] text-slate-500 dark:text-gray-400 mb-0">
        Perbandingan total pemasukan dan pengeluaran warga per bulan.
      </p>
    </template>
    <div class="h-80 w-full">
      <Chart
        type="bar"
        :data="barChartData"
        :options="barChartOptions"
        class="h-full w-full"
      />
    </div>
  </UiCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Chart from 'primevue/chart'
import UiCard from '@/components/UiCard.vue'
import { useDarkMode } from '@/composables/useDarkMode'

const props = defineProps<{
  transactions: any[]
}>()

const { isDark } = useDarkMode()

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

const barChartOptions = computed(() => {
  const textColor = isDark.value ? '#e2e8f0' : '#475569'
  const subTextColor = isDark.value ? '#94a3b8' : '#64748b'
  const gridColor = isDark.value ? 'rgba(255, 255, 255, 0.08)' : '#f1f5f9'

  return {
    maintainAspectRatio: false,
    aspectRatio: 0.8,
    plugins: {
      legend: {
        labels: {
          color: textColor,
          font: { family: 'Inter', weight: '600', size: 12 },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: subTextColor, font: { family: 'Inter' } },
        grid: { display: false },
      },
      y: {
        ticks: { color: subTextColor, font: { family: 'Inter' } },
        grid: { color: gridColor },
      },
    },
  }
})
</script>
