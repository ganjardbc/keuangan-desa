<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTenantsStore } from '@/modules/tenants/stores'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import TemplateList from '@/components/TemplateList.vue'
import TenantDialog from '../components/TenantDialog.vue'

const store = useTenantsStore()

const isDialogOpen = ref(false)
const editData = ref<any>(null)
const first = ref(0)

onMounted(() => {
  store.fetchTenants()
})

const openAddDialog = () => {
  editData.value = null
  isDialogOpen.value = true
}

const openEditDialog = (tenant: any) => {
  editData.value = tenant
  isDialogOpen.value = true
}

const handleSaved = () => {
  isDialogOpen.value = false
}

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
</script>

<template>
  <TemplateList
    title="Kelola Tenant (Komunitas/Desa)"
    description="Daftar entitas multi-tenant mandiri yang terintegrasi di KasKita"
  >
    <template #actions>
      <Button label="Tambah Tenant" icon="pi pi-plus" @click="openAddDialog" />
    </template>

    <DataTable
      v-model:first="first"
      :value="store.tenants"
      :loading="store.loading"
      responsive-layout="scroll"
      class="w-full shadow-sm rounded-lg overflow-hidden"
      :paginator="true"
      :rows="10"
      paginator-template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink"
      :rows-per-page-options="[5, 10, 20, 50]"
    >
      <Column
        header="No."
        class="!border-slate-100 dark:!border-zinc-800 !p-3 w-12 text-center text-xs font-semibold text-slate-500 dark:text-zinc-400"
      >
        <template #body="slotProps">
          {{ first + slotProps.index + 1 }}
        </template>
      </Column>

      <Column
        field="name"
        header="Nama Tenant"
        class="!border-slate-100 dark:!border-zinc-800"
      >
        <template #body="slotProps">
          <div>
            <p class="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {{ slotProps.data.name }}
            </p>
            <p class="text-[10px] text-slate-500 dark:text-zinc-400 mt-0.5">
              {{ slotProps.data.address || 'Alamat belum diatur' }}
            </p>
          </div>
        </template>
      </Column>

      <Column
        field="code"
        header="Kode Tenant"
        class="!border-slate-100 dark:!border-zinc-800 font-mono text-xs text-slate-700 dark:text-zinc-300"
      >
        <template #body="slotProps">
          <span
            class="bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 px-2 py-0.5 rounded font-bold text-slate-700 dark:text-zinc-300"
          >
            {{ slotProps.data.code }}
          </span>
        </template>
      </Column>

      <Column
        field="isActive"
        header="Status"
        class="!border-slate-100 dark:!border-zinc-800"
      >
        <template #body="slotProps">
          <Tag
            :value="slotProps.data.isActive ? 'AKTIF' : 'NON-AKTIF'"
            :severity="slotProps.data.isActive ? 'success' : 'danger'"
            class="text-[9px]"
          />
        </template>
      </Column>

      <Column
        field="createdAt"
        header="Tanggal Terdaftar"
        class="!border-slate-100 dark:!border-zinc-800 text-xs text-slate-500 dark:text-zinc-400"
      >
        <template #body="slotProps">
          {{ formatDate(slotProps.data.createdAt) }}
        </template>
      </Column>

      <Column
        header="Aksi"
        class="!border-slate-100 dark:!border-zinc-800 text-center w-24"
        header-class="text-center"
      >
        <template #body="slotProps">
          <Button
            icon="pi pi-pencil"
            severity="secondary"
            text
            size="small"
            title="Edit Tenant"
            @click="openEditDialog(slotProps.data)"
          />
        </template>
      </Column>
    </DataTable>
  </TemplateList>

  <TenantDialog
    v-model:visible="isDialogOpen"
    :edit-data="editData"
    @saved="handleSaved"
  />
</template>
