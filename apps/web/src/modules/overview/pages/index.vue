<template>
  <TemplateList
    title="Overview"
    description="Ringkasan keuangan, warga, dan kegiatan desa secara menyeluruh"
  >
    <!-- Loading skeleton -->
    <div v-if="store.loading" class="overview__loading">
      <div v-for="n in 4" :key="n" class="overview__skeleton-card" />
      <div class="overview__skeleton-chart lg:col-span-2" />
      <div class="overview__skeleton-chart" />
    </div>

    <template v-else>
      <!-- ── KPI Cards ─────────────────────────────────────────── -->
      <div class="overview__kpi-grid">
        <!-- Pemasukan -->
        <div class="overview__kpi-card overview__kpi-card--green">
          <div class="overview__kpi-icon overview__kpi-icon--green">
            <i class="pi pi-arrow-down-left" />
          </div>
          <div class="overview__kpi-body">
            <p class="overview__kpi-label">Total Pemasukan</p>
            <p class="overview__kpi-value">
              {{ formatCurrency(store.stats.totalPemasukan) }}
            </p>
          </div>
        </div>

        <!-- Pengeluaran -->
        <div class="overview__kpi-card overview__kpi-card--red">
          <div class="overview__kpi-icon overview__kpi-icon--red">
            <i class="pi pi-arrow-up-right" />
          </div>
          <div class="overview__kpi-body">
            <p class="overview__kpi-label">Total Pengeluaran</p>
            <p class="overview__kpi-value">
              {{ formatCurrency(store.stats.totalPengeluaran) }}
            </p>
          </div>
        </div>

        <!-- Saldo -->
        <div class="overview__kpi-card overview__kpi-card--blue">
          <div class="overview__kpi-icon overview__kpi-icon--blue">
            <i class="pi pi-wallet" />
          </div>
          <div class="overview__kpi-body">
            <p class="overview__kpi-label">Saldo Kas Bersih</p>
            <p
              class="overview__kpi-value"
              :class="
                store.stats.totalSaldo >= 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              "
            >
              {{ formatCurrency(store.stats.totalSaldo) }}
            </p>
          </div>
        </div>

        <!-- Warga Aktif -->
        <div class="overview__kpi-card overview__kpi-card--purple">
          <div class="overview__kpi-icon overview__kpi-icon--purple">
            <i class="pi pi-users" />
          </div>
          <div class="overview__kpi-body">
            <p class="overview__kpi-label">Warga Aktif</p>
            <p class="overview__kpi-value">
              {{ activeWarga }}
              <span class="overview__kpi-sub"
                >/ {{ store.wargaList.length }}</span
              >
            </p>
          </div>
        </div>
      </div>

      <!-- ── Charts Row ─────────────────────────────────────────── -->
      <div class="overview__charts-grid">
        <!-- Monthly Cash Flow Bar Chart -->
        <div class="overview__chart-card lg:col-span-2">
          <h2 class="overview__section-title">Arus Kas Bulanan</h2>
          <Chart
            type="bar"
            :data="monthlyChartData"
            :options="barChartOptions"
            class="h-64"
          />
        </div>

        <!-- Category Doughnut Chart -->
        <div class="overview__chart-card">
          <h2 class="overview__section-title">Distribusi Kategori</h2>
          <Chart
            type="doughnut"
            :data="categoryChartData"
            :options="doughnutOptions"
            class="h-64"
          />
        </div>
      </div>

      <!-- ── Bottom Row ─────────────────────────────────────────── -->
      <div class="overview__bottom-grid">
        <!-- Kas Accounts -->
        <div class="overview__card">
          <h2 class="overview__section-title">
            <i class="pi pi-credit-card mr-2" />Akun Kas
          </h2>
          <div class="overview__kas-list">
            <div
              v-for="kas in store.kasAccounts"
              :key="kas.id"
              class="overview__kas-item"
            >
              <div class="overview__kas-info">
                <p class="overview__kas-name">{{ kas.name }}</p>
                <p class="overview__kas-number">
                  {{ kas.accountNumber || 'Tanpa nomor rekening' }}
                </p>
              </div>
              <p
                class="overview__kas-balance"
                :class="
                  kas.balance >= 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-red-500 dark:text-red-400'
                "
              >
                {{ formatCurrency(kas.balance) }}
              </p>
            </div>
            <p v-if="!store.kasAccounts.length" class="overview__empty-text">
              Belum ada akun kas
            </p>
          </div>
        </div>

        <!-- Warga Status Breakdown -->
        <div class="overview__card">
          <h2 class="overview__section-title">
            <i class="pi pi-chart-pie mr-2" />Status Pembayaran Warga
          </h2>
          <div class="overview__warga-stats">
            <div class="overview__warga-stat-item">
              <span class="overview__warga-dot overview__warga-dot--green" />
              <span class="overview__warga-stat-label">Sudah Bayar</span>
              <span class="overview__warga-stat-value">{{
                wargaStatus.sudah_bayar
              }}</span>
            </div>
            <div class="overview__warga-stat-item">
              <span class="overview__warga-dot overview__warga-dot--yellow" />
              <span class="overview__warga-stat-label">Belum Bayar</span>
              <span class="overview__warga-stat-value">{{
                wargaStatus.belum_bayar
              }}</span>
            </div>
            <div class="overview__warga-stat-item">
              <span class="overview__warga-dot overview__warga-dot--red" />
              <span class="overview__warga-stat-label">Menunggak</span>
              <span class="overview__warga-stat-value">{{
                wargaStatus.menunggak
              }}</span>
            </div>
          </div>
          <Chart
            type="doughnut"
            :data="wargaChartData"
            :options="wargaDoughnutOptions"
            class="h-44 mt-4"
          />
        </div>

        <!-- Top Projects -->
        <div class="overview__card">
          <h2 class="overview__section-title">
            <i class="pi pi-briefcase mr-2" />Anggaran Kegiatan
          </h2>
          <div class="overview__project-list">
            <div
              v-for="project in topProjects"
              :key="project.id"
              class="overview__project-item"
            >
              <div class="overview__project-header">
                <p class="overview__project-name">{{ project.name }}</p>
                <Tag
                  :value="project.status"
                  :severity="projectStatusSeverity(project.status)"
                  size="small"
                />
              </div>
              <div class="overview__project-progress-wrap">
                <ProgressBar
                  :value="projectProgress(project)"
                  class="overview__project-progress"
                />
                <p class="overview__project-meta">
                  {{ formatCurrency(project.spent) }}
                  <span class="text-slate-400">
                    / {{ formatCurrency(project.budgetLimit) }}</span
                  >
                </p>
              </div>
            </div>
            <p v-if="!store.projects.length" class="overview__empty-text">
              Belum ada proyek kegiatan
            </p>
          </div>
        </div>
      </div>

      <!-- ── Recent Transactions ──────────────────────────────── -->
      <div class="overview__card">
        <h2 class="overview__section-title">
          <i class="pi pi-list mr-2" />Transaksi Terbaru
        </h2>
        <DataTable
          :value="recentTransactions"
          class="overview__table"
          striped-rows
          size="small"
          responsive-layout="scroll"
        >
          <Column field="date" header="Tanggal" style="min-width: 100px">
            <template #body="{ data }">
              <span class="overview__table-text">{{
                formatDate(data.date)
              }}</span>
            </template>
          </Column>
          <Column field="title" header="Keterangan" style="min-width: 180px">
            <template #body="{ data }">
              <span class="overview__table-text font-medium">{{
                data.title
              }}</span>
            </template>
          </Column>
          <Column field="category" header="Kategori" style="min-width: 120px">
            <template #body="{ data }">
              <Tag :value="data.category" severity="secondary" size="small" />
            </template>
          </Column>
          <Column field="type" header="Tipe" style="min-width: 100px">
            <template #body="{ data }">
              <Tag
                :value="data.type === 'pemasukan' ? 'Pemasukan' : 'Pengeluaran'"
                :severity="data.type === 'pemasukan' ? 'success' : 'danger'"
                size="small"
              />
            </template>
          </Column>
          <Column
            field="amount"
            header="Jumlah"
            style="min-width: 140px; text-align: right"
          >
            <template #body="{ data }">
              <span
                class="overview__table-amount font-semibold"
                :class="
                  data.type === 'pemasukan'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-red-500 dark:text-red-400'
                "
              >
                {{ data.type === 'pemasukan' ? '+' : '-'
                }}{{ formatCurrency(data.amount) }}
              </span>
            </template>
          </Column>
          <template #empty>
            <p class="overview__empty-text text-center py-4">
              Belum ada transaksi
            </p>
          </template>
        </DataTable>
      </div>
    </template>
  </TemplateList>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useOverviewStore } from '@/modules/overview/stores'

import TemplateList from '@/components/TemplateList.vue'
import Chart from 'primevue/chart'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import ProgressBar from 'primevue/progressbar'

const store = useOverviewStore()

onMounted(() => {
  store.fetchAll()
})

// ── Formatters ────────────────────────────────────────────────────────────────

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)

const formatDate = (dateStr: string) => {
  if (!dateStr) return '-'
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateStr))
}

// ── Computed Data ─────────────────────────────────────────────────────────────

const activeWarga = computed(
  () => store.wargaList.filter((w) => w.isActive).length,
)

const wargaStatus = computed(() => ({
  sudah_bayar: store.wargaList.filter((w) => w.status === 'sudah_bayar').length,
  belum_bayar: store.wargaList.filter((w) => w.status === 'belum_bayar').length,
  menunggak: store.wargaList.filter((w) => w.status === 'menunggak').length,
}))

const recentTransactions = computed(() =>
  [...store.transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10),
)

const topProjects = computed(() =>
  [...store.projects].sort((a, b) => b.spent - a.spent).slice(0, 5),
)

const projectProgress = (project: any): number => {
  if (!project.budgetLimit) return 0
  return Math.min(Math.round((project.spent / project.budgetLimit) * 100), 100)
}

const projectStatusSeverity = (status: string) => {
  switch (status) {
    case 'BERJALAN':
      return 'info'
    case 'SELESAI':
      return 'success'
    default:
      return 'warn'
  }
}

// ── Chart Data ────────────────────────────────────────────────────────────────

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
]

const monthlyChartData = computed(() => {
  const pemasukan = Array(12).fill(0)
  const pengeluaran = Array(12).fill(0)

  store.transactions.forEach((tx) => {
    const month = new Date(tx.date).getMonth()
    if (tx.type === 'pemasukan') pemasukan[month] += tx.amount
    else pengeluaran[month] += tx.amount
  })

  return {
    labels: MONTH_NAMES,
    datasets: [
      {
        label: 'Pemasukan',
        data: pemasukan,
        backgroundColor: 'rgba(52, 211, 153, 0.7)',
        borderColor: 'rgb(52, 211, 153)',
        borderWidth: 1,
        borderRadius: 4,
      },
      {
        label: 'Pengeluaran',
        data: pengeluaran,
        backgroundColor: 'rgba(248, 113, 113, 0.7)',
        borderColor: 'rgb(248, 113, 113)',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  }
})

const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'top' as const },
    tooltip: {
      callbacks: {
        label: (ctx: any) =>
          ` ${ctx.dataset.label}: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(ctx.raw)}`,
      },
    },
  },
  scales: {
    x: { grid: { display: false } },
    y: {
      ticks: {
        callback: (value: any) =>
          new Intl.NumberFormat('id-ID', {
            notation: 'compact',
            compactDisplay: 'short',
          }).format(value),
      },
    },
  },
}

const categoryChartData = computed(() => {
  const catMap: Record<string, number> = {}
  store.transactions.forEach((tx) => {
    catMap[tx.category] = (catMap[tx.category] || 0) + tx.amount
  })
  const labels = Object.keys(catMap)
  const data = Object.values(catMap)
  const palette = [
    '#6366f1',
    '#22d3ee',
    '#f59e0b',
    '#34d399',
    '#f87171',
    '#a78bfa',
    '#fb923c',
    '#38bdf8',
    '#4ade80',
    '#e879f9',
  ]
  return {
    labels,
    datasets: [
      {
        data,
        backgroundColor: labels.map((_, i) => palette[i % palette.length]),
        hoverOffset: 8,
      },
    ],
  }
})

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'bottom' as const },
    tooltip: {
      callbacks: {
        label: (ctx: any) =>
          ` ${ctx.label}: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(ctx.raw)}`,
      },
    },
  },
}

const wargaChartData = computed(() => ({
  labels: ['Sudah Bayar', 'Belum Bayar', 'Menunggak'],
  datasets: [
    {
      data: [
        wargaStatus.value.sudah_bayar,
        wargaStatus.value.belum_bayar,
        wargaStatus.value.menunggak,
      ],
      backgroundColor: ['#34d399', '#fbbf24', '#f87171'],
      hoverOffset: 6,
    },
  ],
}))

const wargaDoughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
}
</script>

<style scoped>
@import 'tailwindcss';
@import '@/assets/styles/themes.css';

/* ── Loading Skeletons ─────────────────────────────────────────────────────── */
.overview__loading {
  @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4;
}

.overview__skeleton-card {
  @apply h-28 rounded-xl bg-gray-200 dark:bg-dark animate-pulse;
}

.overview__skeleton-chart {
  @apply h-72 rounded-xl bg-gray-200 dark:bg-dark animate-pulse;
}

/* ── KPI Grid ──────────────────────────────────────────────────────────────── */
.overview__kpi-grid {
  @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4;
}

.overview__kpi-card {
  @apply flex items-center gap-4 rounded-xl p-5 border border-gray-100
         bg-white shadow-sm transition-shadow hover:shadow-md
         dark:bg-dark-secondary dark:border-dark;
}

.overview__kpi-card--green {
  @apply border-l-4 border-l-emerald-400;
}
.overview__kpi-card--red {
  @apply border-l-4 border-l-red-400;
}
.overview__kpi-card--blue {
  @apply border-l-4 border-l-blue-400;
}
.overview__kpi-card--purple {
  @apply border-l-4 border-l-violet-400;
}

.overview__kpi-icon {
  @apply flex items-center justify-center w-12 h-12 rounded-xl text-xl shrink-0;
}

.overview__kpi-icon--green {
  @apply bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400;
}
.overview__kpi-icon--red {
  @apply bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400;
}
.overview__kpi-icon--blue {
  @apply bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400;
}
.overview__kpi-icon--purple {
  @apply bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400;
}

.overview__kpi-body {
  @apply flex-1 min-w-0;
}

.overview__kpi-label {
  @apply text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide truncate;
}

.overview__kpi-value {
  @apply text-xl font-bold text-gray-900 dark:text-white mt-0.5 truncate;
}

.overview__kpi-sub {
  @apply text-sm font-normal text-gray-400 dark:text-gray-500;
}

/* ── Charts Grid ───────────────────────────────────────────────────────────── */
.overview__charts-grid {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-4;
}

/* ── Bottom Grid ───────────────────────────────────────────────────────────── */
.overview__bottom-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4;
}

/* ── Card ──────────────────────────────────────────────────────────────────── */
.overview__card {
  @apply rounded-xl border border-gray-100 bg-white p-5 shadow-sm
         dark:bg-dark-secondary dark:border-dark;
}

.overview__chart-card {
  @apply rounded-xl border border-gray-100 bg-white p-5 shadow-sm
         dark:bg-dark-secondary dark:border-dark;
}

.overview__section-title {
  @apply text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 flex items-center;
}

/* ── Kas List ──────────────────────────────────────────────────────────────── */
.overview__kas-list {
  @apply flex flex-col gap-3;
}

.overview__kas-item {
  @apply flex items-center justify-between gap-2 py-2 border-b border-gray-100 dark:border-dark last:border-0;
}

.overview__kas-name {
  @apply text-sm font-medium text-gray-800 dark:text-gray-200;
}

.overview__kas-number {
  @apply text-xs text-gray-400 dark:text-gray-500;
}

.overview__kas-balance {
  @apply text-sm font-semibold shrink-0;
}

/* ── Warga Stats ───────────────────────────────────────────────────────────── */
.overview__warga-stats {
  @apply flex flex-col gap-2;
}

.overview__warga-stat-item {
  @apply flex items-center gap-2 text-sm;
}

.overview__warga-dot {
  @apply w-2.5 h-2.5 rounded-full shrink-0;
}

.overview__warga-dot--green {
  @apply bg-emerald-400;
}
.overview__warga-dot--yellow {
  @apply bg-yellow-400;
}
.overview__warga-dot--red {
  @apply bg-red-400;
}

.overview__warga-stat-label {
  @apply flex-1 text-gray-600 dark:text-gray-400;
}

.overview__warga-stat-value {
  @apply font-semibold text-gray-800 dark:text-gray-200;
}

/* ── Projects ──────────────────────────────────────────────────────────────── */
.overview__project-list {
  @apply flex flex-col gap-4;
}

.overview__project-header {
  @apply flex items-center justify-between gap-2 mb-1;
}

.overview__project-name {
  @apply text-sm font-medium text-gray-800 dark:text-gray-200 truncate;
}

.overview__project-progress-wrap {
  @apply flex flex-col gap-1;
}

.overview__project-progress {
  @apply h-2!;
}

.overview__project-meta {
  @apply text-xs text-gray-500 dark:text-gray-400;
}

/* ── Table ─────────────────────────────────────────────────────────────────── */
.overview__table {
  @apply text-sm;
}
.overview__table-text {
  @apply text-gray-700 dark:text-gray-300;
}
.overview__table-amount {
  @apply tabular-nums;
}

/* ── Empty State ───────────────────────────────────────────────────────────── */
.overview__empty-text {
  @apply text-sm text-gray-400 dark:text-gray-500 italic;
}
</style>
