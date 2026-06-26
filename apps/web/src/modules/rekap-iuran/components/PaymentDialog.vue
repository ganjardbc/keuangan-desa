<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import Dialog from 'primevue/dialog'
import Button from 'primevue/button'
import Select from 'primevue/select'
import InputNumber from 'primevue/inputnumber'

const props = defineProps<{
  warga: any
  month: number | null
  year: number
  kasAccounts: any[]
  loading?: boolean
  hasWritePermission?: boolean
}>()

const emit = defineEmits<{
  (
    e: 'pay',
    payload: { jenisIuranId: string; amountPaid: number; kasAccountId: string },
  ): void
  (e: 'send-wa', payload: { payment: any }): void
}>()

const visible = defineModel<boolean>('visible', { default: false })

const selectedIuranId = ref<string>('')
const amountPaid = ref<number>(0)
const selectedKasAccountId = ref<string>('')

const monthsList = [
  { value: 1, name: 'Jan', nameFull: 'Januari' },
  { value: 2, name: 'Feb', nameFull: 'Februari' },
  { value: 3, name: 'Mar', nameFull: 'Maret' },
  { value: 4, name: 'Apr', nameFull: 'April' },
  { value: 5, name: 'Mei', nameFull: 'Mei' },
  { value: 6, name: 'Jun', nameFull: 'Juni' },
  { value: 7, name: 'Jul', nameFull: 'Juli' },
  { value: 8, name: 'Agt', nameFull: 'Agustus' },
  { value: 9, name: 'Sep', nameFull: 'September' },
  { value: 10, name: 'Okt', nameFull: 'Oktober' },
  { value: 11, name: 'Nov', nameFull: 'November' },
  { value: 12, name: 'Des', nameFull: 'Desember' },
]

const selectedMonthName = computed(() => {
  if (props.month === null) return ''
  return monthsList.find((m) => m.value === props.month)?.nameFull || ''
})

const getMonthData = (warga: any, monthVal: number) => {
  return (
    warga?.months?.find((m: any) => m.month === monthVal) || {
      isPaid: false,
      payments: [],
    }
  )
}

const unpaidIurans = computed(() => {
  if (!props.warga || props.month === null) return []
  const monthData = getMonthData(props.warga, props.month)
  const paidIuranNames = monthData.payments.map((p: any) => p.jenisIuranName)

  return props.warga.iuranBulanan.filter(
    (ib: any) => !paidIuranNames.includes(ib.jenisIuran.name),
  )
})

// Initialize/reset form when warga, month or accounts change
watch(
  [() => props.warga, () => props.month, () => props.kasAccounts, visible],
  ([, , newAccounts, isOpen]) => {
    if (!isOpen) return

    const unpaid = unpaidIurans.value
    if (unpaid.length > 0) {
      selectedIuranId.value = unpaid[0].jenisIuran.id
      amountPaid.value =
        unpaid[0].customAmount ?? unpaid[0].jenisIuran.defaultAmount
    } else {
      selectedIuranId.value = ''
      amountPaid.value = 0
    }

    if (newAccounts && newAccounts.length > 0 && !selectedKasAccountId.value) {
      selectedKasAccountId.value = newAccounts[0].id
    }
  },
  { immediate: true },
)

// Automatically update amount when selected iuran changes
watch(selectedIuranId, (newId) => {
  if (!newId || !props.warga) return
  const mapping = props.warga.iuranBulanan.find(
    (ib: any) => ib.jenisIuran.id === newId,
  )
  if (mapping) {
    amountPaid.value = mapping.customAmount ?? mapping.jenisIuran.defaultAmount
  }
})

const handlePaySubmit = () => {
  if (
    !selectedIuranId.value ||
    amountPaid.value <= 0 ||
    !selectedKasAccountId.value
  )
    return
  emit('pay', {
    jenisIuranId: selectedIuranId.value,
    amountPaid: amountPaid.value,
    kasAccountId: selectedKasAccountId.value,
  })
}

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(val)
}

const formatDate = (dateStr: string) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
</script>

<template>
  <Dialog
    v-model:visible="visible"
    :header="`Status Iuran: ${warga?.name || ''}`"
    modal
    class="w-full max-w-lg bg-white dark:bg-dark-secondary border border-slate-200 dark:border-zinc-800 rounded-2xl text-slate-900 dark:text-zinc-100"
  >
    <div class="space-y-6 pt-4">
      <!-- Metadata Badge-like layout -->
      <div
        class="bg-slate-50 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800 p-4 rounded-2xl flex justify-between items-center relative overflow-hidden"
      >
        <div
          class="absolute -right-3 -top-3 text-slate-100 dark:text-zinc-900/30 select-none"
        >
          <i class="pi pi-user-edit text-6xl"></i>
        </div>
        <div class="relative z-10">
          <p
            class="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider"
          >
            Warga & No. Rumah
          </p>
          <p class="font-bold text-slate-800 dark:text-zinc-200 text-sm mt-0.5">
            {{ warga?.name }}
          </p>
          <p class="text-xs text-slate-500 dark:text-zinc-400 font-mono mt-0.5">
            Rumah: No. {{ warga?.houseNumber }}
          </p>
        </div>
        <div class="text-right relative z-10">
          <p
            class="text-[10px] font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider"
          >
            Periode Tagihan
          </p>
          <span
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950/20 text-primary-700 dark:text-primary-400 text-xs font-bold border border-primary-100 dark:border-primary-900/30 mt-1"
          >
            <i class="pi pi-calendar text-[10px]"></i>
            {{ selectedMonthName }} {{ year }}
          </span>
        </div>
      </div>

      <!-- History/List of Payments in selected month -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <h4
            class="text-xs font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1.5 select-none"
          >
            <i class="pi pi-check-circle text-emerald-500"></i>
            Iuran Terbayar Bulan Ini
          </h4>
          <span
            v-if="warga && month !== null"
            class="text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-100 dark:border-emerald-900/30"
          >
            {{ getMonthData(warga, month).payments.length }}
            Terbayar
          </span>
        </div>

        <div v-if="warga && month !== null">
          <div
            v-if="getMonthData(warga, month).payments.length > 0"
            class="bg-white dark:bg-dark border border-slate-200/80 dark:border-zinc-800 rounded-2xl overflow-hidden divide-y divide-slate-100 dark:divide-zinc-800 shadow-sm"
          >
            <div
              v-for="p in getMonthData(warga, month).payments"
              :key="p.id"
              class="flex items-center justify-between p-4 hover:bg-slate-50/50 dark:hover:bg-zinc-900/30 transition-colors gap-3"
            >
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <p
                    class="text-sm font-bold text-slate-800 dark:text-zinc-200 truncate"
                  >
                    {{ p.jenisIuranName }}
                  </p>
                  <span
                    class="text-[9px] font-semibold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-100/50 dark:border-emerald-900/30 flex items-center gap-0.5"
                  >
                    <i class="pi pi-check text-[8px]"></i> Lunas
                  </span>
                </div>
                <p
                  class="text-[10px] text-slate-400 dark:text-zinc-500 flex items-center gap-1 mt-1"
                >
                  <i class="pi pi-calendar text-[10px]"></i>
                  Tgl Bayar: {{ formatDate(p.paidAt) }}
                </p>
              </div>
              <div class="flex items-center gap-3">
                <div class="text-right">
                  <span
                    class="text-sm font-extrabold text-slate-900 dark:text-zinc-100"
                    >{{ formatCurrency(p.amountPaid) }}</span
                  >
                </div>
                <!-- WhatsApp Receipt Button (Bendahara only) -->
                <Button
                  v-if="hasWritePermission"
                  :title="
                    warga?.phoneNumber
                      ? `Kirim kuitansi ke ${warga.phoneNumber}`
                      : 'Kirim kuitansi (pilih kontak manual)'
                  "
                  icon="pi pi-whatsapp"
                  severity="success"
                  outlined
                  class="!flex !items-center !justify-center !w-8 !h-8 !rounded-xl !bg-emerald-50 dark:!bg-emerald-950/30 hover:hover:!bg-emerald-500 hover:hover:!text-white !text-emerald-600 dark:!text-emerald-400 !transition-all !duration-200 !cursor-pointer !flex-shrink-0 active:!scale-90 !border !border-emerald-100/50 dark:!border-emerald-900/30 !p-0"
                  @click="emit('send-wa', { payment: p })"
                />
              </div>
            </div>
          </div>
          <div
            v-else
            class="text-center py-8 bg-slate-50/50 dark:bg-zinc-900/20 border border-slate-200 dark:border-zinc-800 border-dashed rounded-2xl text-slate-400 dark:text-zinc-500 text-xs flex flex-col items-center justify-center gap-2 select-none"
          >
            <i class="pi pi-inbox text-lg text-slate-300"></i>
            <span>Belum ada iuran yang terbayar di bulan ini.</span>
          </div>
        </div>
      </div>

      <!-- Payment input -->
      <div
        v-if="hasWritePermission && unpaidIurans.length > 0"
        class="bg-slate-50/80 dark:bg-zinc-900/30 border border-slate-200/80 dark:border-zinc-800/80 p-5 rounded-2xl space-y-4 shadow-sm"
      >
        <div class="flex items-center justify-between">
          <h4
            class="text-xs font-bold text-slate-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-1.5 select-none"
          >
            <i class="pi pi-plus-circle text-primary-500"></i>
            Catat Pembayaran Baru
          </h4>
          <span
            class="text-[9px] font-semibold bg-primary-50 dark:bg-primary-950/20 text-primary-700 dark:text-primary-400 px-2 py-0.5 rounded-full border border-primary-100 dark:border-primary-900/30"
          >
            {{ unpaidIurans.length }} Belum Bayar
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <!-- Select Dues -->
          <div class="flex flex-col gap-1.5">
            <label
              class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
              >Pilih Jenis Iuran</label
            >
            <Select
              v-model="selectedIuranId"
              :options="unpaidIurans"
              option-value="jenisIuran.id"
              option-label="jenisIuran.name"
              placeholder="Pilih Iuran"
              class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 rounded-xl text-xs"
            />
          </div>

          <!-- Amount Input -->
          <div class="flex flex-col gap-1.5">
            <label
              class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
              >Jumlah Dibayar (Rp)</label
            >
            <InputNumber
              v-model="amountPaid"
              mode="currency"
              currency="IDR"
              locale="id-ID"
              :min="0"
              class="w-full"
              input-class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-xs"
            />
          </div>

          <!-- Account Dropdown -->
          <div class="flex flex-col gap-1.5 sm:col-span-2">
            <label
              class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
              >Akun Kas Penerima</label
            >
            <Select
              v-model="selectedKasAccountId"
              :options="kasAccounts"
              option-value="id"
              option-label="name"
              placeholder="Pilih Rekening Kas"
              class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 rounded-xl text-xs"
            />
          </div>
        </div>
      </div>

      <div
        v-else-if="unpaidIurans.length === 0"
        class="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 p-4 rounded-2xl text-center flex items-center justify-center gap-2 shadow-sm select-none"
      >
        <i
          class="pi pi-verified text-lg text-emerald-600 dark:text-emerald-400"
        ></i>
        <p class="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
          Semua iuran terhubung untuk bulan ini telah dilunasi!
        </p>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-end gap-4">
        <Button label="Tutup" severity="secondary" @click="visible = false" />
        <Button
          :loading="loading"
          label="Catat Pembayaran"
          icon="pi pi-credit-card"
          size="small"
          :disabled="!unpaidIurans.length"
          @click="handlePaySubmit"
        />
      </div>
    </template>
  </Dialog>
</template>
