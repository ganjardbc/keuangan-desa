<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useIuranStore } from '@/modules/iuran/stores'
import { useAuthStore } from '@/modules/auth/stores/auth'
import TemplateList from '@/components/TemplateList.vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import Paginator from 'primevue/paginator'
import InputText from 'primevue/inputtext'

// Import new Dialog components
import JenisIuranDialog from '@/modules/iuran/components/JenisIuranDialog.vue'
import ConfirmDeleteDialog from '@/modules/iuran/components/ConfirmDeleteDialog.vue'

const iuranStore = useIuranStore()
const authStore = useAuthStore()

// State Dialog
const isDialogOpen = ref(false)
const isEditing = ref(false)
const currentId = ref<string | null>(null)
const selectedIuran = ref<any>(null)

// Confirm Delete State
const isConfirmDeleteOpen = ref(false)
const deleteIuranId = ref<string | null>(null)

const periods = ['BULANAN', 'TAHUNAN', 'INSIDENTAL']

const searchQuery = ref('')
const first = ref(0)
const rows = ref(6)

const paginatedJenisIuranList = computed(() => {
  const start = first.value
  const end = first.value + rows.value
  return filteredJenisIuranList.value.slice(start, end)
})

watch(searchQuery, () => {
  first.value = 0
})

onMounted(() => {
  iuranStore.fetchJenisIuran()
})

const filteredJenisIuranList = computed(() => {
  if (!searchQuery.value) return iuranStore.jenisIuranList
  const q = searchQuery.value.toLowerCase()
  return iuranStore.jenisIuranList.filter((item) =>
    item.name.toLowerCase().includes(q),
  )
})

const openAddDialog = () => {
  isEditing.value = false
  currentId.value = null
  selectedIuran.value = null
  isDialogOpen.value = true
}

const openEditDialog = (item: any) => {
  isEditing.value = true
  currentId.value = item.id
  selectedIuran.value = item
  isDialogOpen.value = true
}

const handleSave = async (payload: {
  name: string
  defaultAmount: number
  period: string
}) => {
  let success = false
  if (isEditing.value && currentId.value) {
    success = await iuranStore.updateJenisIuran(currentId.value, payload)
  } else {
    success = await iuranStore.addJenisIuran(payload)
  }

  if (success) {
    isDialogOpen.value = false
  }
}

const triggerDelete = (id: string) => {
  deleteIuranId.value = id
  isConfirmDeleteOpen.value = true
}

const confirmDelete = async () => {
  if (!deleteIuranId.value) return
  await iuranStore.deleteJenisIuran(deleteIuranId.value)
  isConfirmDeleteOpen.value = false
  deleteIuranId.value = null
}

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(val)
}
</script>

<template>
  <TemplateList
    title="Konfigurasi Jenis Iuran"
    description="Atur kategori pungutan iuran wajib warga"
  >
    <!-- Toolbar -->
    <div
      class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto"
    >
      <div class="relative flex-1 flex items-center">
        <InputGroup>
          <InputText v-model="searchQuery" placeholder="Cari iuran..." fluid />
          <InputGroupAddon>
            <i class="pi pi-search text-slate-400" />
          </InputGroupAddon>
        </InputGroup>
      </div>
      <div class="flex flex-col sm:flex-row items-center gap-3">
        <Button
          v-if="authStore.hasPermission('iuran.create')"
          label="Tambah Iuran"
          icon="pi pi-plus"
          @click="openAddDialog"
        />
      </div>
    </div>

    <!-- Grid of Tariffs -->
    <div v-if="paginatedJenisIuranList.length > 0" class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card v-for="item in paginatedJenisIuranList" :key="item.id">
          <template #content>
            <div class="flex items-center justify-between">
              <span
                class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
                >Kategori Iuran</span
              >
              <Tag :value="item.period" severity="info" class="text-[10px]" />
            </div>
            <h3
              class="text-lg font-bold text-slate-900 dark:text-zinc-100 mt-4"
            >
              {{ item.name }}
            </h3>
            <p
              class="text-2xl font-extrabold text-violet-600 dark:text-violet-400 mt-2"
            >
              {{ formatCurrency(item.defaultAmount) }}
            </p>

            <div
              v-if="
                authStore.hasPermission('iuran.update') ||
                authStore.hasPermission('iuran.delete')
              "
              class="flex items-center gap-2 mt-6 border-t border-slate-100 dark:border-zinc-800 pt-4"
            >
              <Button
                v-if="authStore.hasPermission('iuran.update')"
                icon="pi pi-pencil"
                label="Edit"
                severity="secondary"
                outlined
                size="small"
                class="w-full"
                @click="openEditDialog(item)"
              />
              <Button
                v-if="authStore.hasPermission('iuran.delete')"
                icon="pi pi-trash"
                severity="danger"
                size="small"
                @click="triggerDelete(item.id)"
              />
            </div>
          </template>
        </Card>
      </div>

      <!-- Pagination -->
      <Paginator
        v-model:first="first"
        v-model:rows="rows"
        :total-records="filteredJenisIuranList.length"
        :rows-per-page-options="[3, 6, 9, 12]"
        template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink"
        class="mt-6 !bg-transparent !border-0"
      />
    </div>

    <!-- Empty State -->
    <div
      v-else
      class="bg-slate-50 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800 rounded-2xl p-12 text-center text-slate-500 dark:text-zinc-400"
    >
      <i class="pi pi-info-circle text-3xl mb-3 block"></i>
      Belum ada jenis iuran terkonfigurasi.
    </div>
  </TemplateList>

  <!-- Jenis Iuran Dialog -->
  <JenisIuranDialog
    v-model:visible="isDialogOpen"
    :is-editing="isEditing"
    :iuran="selectedIuran"
    :periods="periods"
    @save="handleSave"
  />

  <!-- Confirm Delete Dialog -->
  <ConfirmDeleteDialog
    v-model:visible="isConfirmDeleteOpen"
    title="Apakah Anda yakin?"
    description="Tindakan ini akan menghapus jenis iuran ini beserta pemetaan iuran warga yang bersangkutan secara permanen."
    :error-message="null"
    @confirm="confirmDelete"
  />
</template>
