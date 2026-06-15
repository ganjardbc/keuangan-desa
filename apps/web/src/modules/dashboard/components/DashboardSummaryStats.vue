<template>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Total Warga Card -->
    <div
      class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center gap-4"
    >
      <div
        class="h-12 w-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center text-lg"
      >
        <i class="pi pi-users"></i>
      </div>
      <div class="flex-1 w-full overflow-hidden">
        <p
          class="text-[10px] text-slate-400 uppercase font-bold tracking-wider"
        >
          Total Warga Terdaftar
        </p>
        <h4 class="text-xl font-bold text-slate-900 mt-0.5">
          {{ totalWarga }} Jiwa
        </h4>
        <p
          class="text-xs text-emerald-500 font-semibold mt-0.5 flex items-center"
        >
          <i class="pi pi-check-circle text-xs mr-2"></i>{{ activeWarga }} Aktif
        </p>
      </div>
    </div>

    <!-- Rasio Pemasukan Card -->
    <div
      class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center gap-4"
    >
      <div
        class="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg"
      >
        <i class="pi pi-check-circle"></i>
      </div>
      <div class="flex-1 w-full overflow-hidden">
        <p
          class="text-[10px] text-slate-400 uppercase font-bold tracking-wider"
        >
          Rasio Pemasukan
        </p>
        <h4 class="text-xl font-bold text-slate-900 mt-0.5">
          {{ incomeRatio }}%
        </h4>
        <p class="text-[10px] text-slate-500 mt-0.5">
          Dari total perputaran kas desa
        </p>
      </div>
    </div>

    <!-- Mutasi Terakhir Card -->
    <div
      class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center gap-4"
    >
      <div
        class="h-12 w-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-lg"
      >
        <i class="pi pi-info-circle"></i>
      </div>
      <div class="flex-1 w-full overflow-hidden">
        <p
          class="text-[10px] text-slate-400 uppercase font-bold tracking-wider"
        >
          Mutasi Terakhir
        </p>
        <h4 class="text-sm font-bold text-slate-900 mt-1 truncate">
          {{ lastMutationTitle }}
        </h4>
        <p class="text-[10px] text-slate-500 mt-0.5">
          {{ lastMutationAmount }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  totalWarga: number
  activeWarga: number
  totalPemasukan: number
  totalPengeluaran: number
  lastMutation: any | null
}>()

const incomeRatio = computed(() => {
  const total = props.totalPemasukan + props.totalPengeluaran
  return total ? Math.round((props.totalPemasukan / total) * 100) : 0
})

const lastMutationTitle = computed(() => {
  return props.lastMutation ? props.lastMutation.title : 'Belum ada transaksi'
})

const lastMutationAmount = computed(() => {
  if (!props.lastMutation) return '-'
  const prefix = props.lastMutation.type === 'pemasukan' ? '+' : '-'
  return `${prefix} ${formatCurrency(props.lastMutation.amount)}`
})

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(val)
}
</script>
