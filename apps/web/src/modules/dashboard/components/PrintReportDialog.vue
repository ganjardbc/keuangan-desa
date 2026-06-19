<template>
  <Dialog
    v-model:visible="visible"
    header="Cetak Laporan Bulanan"
    modal
    class="w-full max-w-sm bg-white dark:bg-dark-secondary border border-slate-200 dark:border-zinc-800 rounded-2xl text-slate-900 dark:text-zinc-100"
  >
    <div class="space-y-4 pt-4">
      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Pilih Bulan</label
        >
        <Select
          v-model="printMonth"
          :options="months"
          option-value="value"
          option-label="name"
          placeholder="Pilih Bulan"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 rounded-xl text-sm"
          required
        />
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Pilih Tahun</label
        >
        <Select
          v-model="printYear"
          :options="years"
          placeholder="Pilih Tahun"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 rounded-xl text-sm"
          required
        />
      </div>
    </div>

    <template #footer>
      <div class="flex items-center gap-3 justify-end mt-6">
        <Button
          label="Batal"
          severity="secondary"
          text
          @click="visible = false"
        />
        <Button label="Cetak" icon="pi pi-print" @click="handlePrint" />
      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Dialog from 'primevue/dialog'
import Select from 'primevue/select'
import Button from 'primevue/button'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  print: [{ month: number; year: number }]
}>()

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

const printMonth = ref(new Date().getMonth() + 1)
const printYear = ref(new Date().getFullYear())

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
const years = [2024, 2025, 2026, 2027, 2028]

const handlePrint = () => {
  emit('print', { month: printMonth.value, year: printYear.value })
  visible.value = false
}
</script>
