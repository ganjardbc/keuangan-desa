<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Textarea from 'primevue/textarea'
import Message from 'primevue/message'
import { useKuitansiStore } from '@/modules/kuitansi/stores'
import TemplateList from '@/components/TemplateList.vue'

const kuitansiStore = useKuitansiStore()

// Form states
const waReceiptTemplate = ref('')
const pdfHeaderTemplate = ref('')

const fetchSettings = async () => {
  await kuitansiStore.fetchSettings()
  waReceiptTemplate.value = kuitansiStore.waReceiptTemplate
  pdfHeaderTemplate.value = kuitansiStore.pdfHeaderTemplate
}

onMounted(() => {
  fetchSettings()
})

const handleSave = async () => {
  await kuitansiStore.saveSettings({
    waReceiptTemplate: waReceiptTemplate.value,
    pdfHeaderTemplate: pdfHeaderTemplate.value,
  })
}
</script>

<template>
  <TemplateList
    title="Pengaturan Kuitansi & WhatsApp"
    description="Kustomisasi template pesan WhatsApp kuitansi pembayaran iuran warga"
  >
    <!-- Alert Message -->
    <div v-if="kuitansiStore.successMessage" class="mb-4">
      <Message severity="success" class="rounded-xl">
        {{ kuitansiStore.successMessage }}
      </Message>
    </div>
    <div v-if="kuitansiStore.error" class="mb-4">
      <Message severity="error" class="rounded-xl">
        {{ kuitansiStore.error }}
      </Message>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Form Input -->
      <Card>
        <template #title>
          <h2 class="text-sm font-bold text-slate-900 dark:text-zinc-100 px-2">
            Kustomisasi Template
          </h2>
        </template>
        <template #content>
          <div
            v-if="kuitansiStore.loading"
            class="text-center py-8 text-slate-400 dark:text-zinc-500 text-xs"
          >
            <i class="pi pi-spin pi-spinner text-lg mb-2 block"></i>
            Memuat data...
          </div>
          <form v-else class="space-y-6 px-2" @submit.prevent="handleSave">
            <!-- Kop Surat PDF -->
            <div class="flex flex-col gap-2">
              <label
                class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
                >Kop Surat PDF (Cetak Laporan)</label
              >
              <Textarea
                v-model="pdfHeaderTemplate"
                placeholder="Desa Sukamaju (RT 03 / RW 04)&#10;Kecamatan Caringin, Bogor"
                rows="3"
                class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm"
                required
              />
              <span class="text-[10px] text-slate-400 dark:text-zinc-500"
                >Kop Surat ini akan dicetak di bagian paling atas jurnal laporan
                keuangan.</span
              >
            </div>

            <!-- WhatsApp Template -->
            <div class="flex flex-col gap-2">
              <label
                class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
                >Template Pesan WhatsApp</label
              >
              <Textarea
                v-model="waReceiptTemplate"
                placeholder="Ketik template kuitansi WhatsApp di sini..."
                rows="10"
                class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-xs font-mono"
                required
              />
              <div
                class="bg-slate-50 dark:bg-zinc-900/30 border border-slate-200 dark:border-zinc-800 p-3 rounded-xl"
              >
                <span
                  class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider block mb-1"
                  >Placeholder yang Didukung:</span
                >

                <div
                  class="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] text-slate-600 dark:text-zinc-300 font-mono"
                >
                  <div>
                    <span class="font-bold text-violet-600 dark:text-violet-400"
                      >{nama}</span
                    >
                    - Nama Warga
                  </div>
                  <div>
                    <span class="font-bold text-violet-600 dark:text-violet-400"
                      >{houseNumber}</span
                    >
                    - No. Rumah
                  </div>
                  <div>
                    <span class="font-bold text-violet-600 dark:text-violet-400"
                      >{periode}</span
                    >
                    - Bulan & Tahun
                  </div>
                  <div>
                    <span class="font-bold text-violet-600 dark:text-violet-400"
                      >{jenisIuran}</span
                    >
                    - Nama Iuran
                  </div>
                  <div>
                    <span class="font-bold text-violet-600 dark:text-violet-400"
                      >{jumlah}</span
                    >
                    - Nominal Bayar
                  </div>
                  <div>
                    <span class="font-bold text-violet-600 dark:text-violet-400"
                      >{tglBayar}</span
                    >
                    - Tanggal Bayar
                  </div>
                </div>
              </div>
            </div>

            <!-- Save Button -->
            <Button
              type="submit"
              :loading="kuitansiStore.submitLoading"
              label="Simpan Pengaturan"
              icon="pi pi-save"
              class="w-full"
            />
          </form>
        </template>
      </Card>

      <!-- Live Preview -->
      <Card>
        <template #title>
          <div class="flex items-center gap-2 mb-4">
            <span class="w-3 h-3 rounded-full bg-rose-500"></span>
            <span class="w-3 h-3 rounded-full bg-amber-500"></span>
            <span class="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span
              class="text-xs font-mono text-slate-400 dark:text-zinc-500 ml-2"
              >Pratinjau Kuitansi WhatsApp</span
            >
          </div>
        </template>
        <template #content>
          <Message icon="pi pi-info-circle" severity="success" class="mb-5">
            <span class="text-xs">
              Dibawah ini adalah tampilan pesan kuitansi setelah placeholder
              diganti dengan data transaksi riil warga.
            </span>
          </Message>

          <div
            class="bg-[#efeae2] dark:bg-[#0b141a] text-slate-800 dark:text-[#e9edef] p-4 rounded-2xl shadow-inner max-w-sm mx-auto relative"
          >
            <!-- WhatsApp Chat bubble styled -->
            <div
              class="bg-white dark:bg-[#202c33] p-3 rounded-lg shadow-sm text-xs relative before:absolute before:right-full before:top-2 before:w-0 before:h-0 before:border-8 before:border-transparent before:border-r-white dark:before:border-r-[#202c33] whitespace-pre-wrap font-sans text-slate-800 dark:text-[#e9edef]"
            >
              <span
                class="font-mono text-[10px] text-slate-400 dark:text-zinc-500 block mb-1"
                >Draf Pesan WhatsApp:</span
              >
              <p class="leading-relaxed">
                {{
                  waReceiptTemplate
                    ? waReceiptTemplate
                        .replace(/{nama}/g, 'Budi Santoso')
                        .replace(/{houseNumber}/g, 'A-12')
                        .replace(/{periode}/g, 'Mei 2026')
                        .replace(/{jenisIuran}/g, 'Iuran Sampah & Keamanan')
                        .replace(/{jumlah}/g, 'Rp 50.000')
                        .replace(/{tglBayar}/g, '26 Mei 2026')
                    : 'Belum ada template.'
                }}
              </p>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </TemplateList>
</template>
