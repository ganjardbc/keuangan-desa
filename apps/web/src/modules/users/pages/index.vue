<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUsersStore } from '@/modules/users/stores'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Tag from 'primevue/tag'
import TemplateList from '@/components/TemplateList.vue'
import UserDialog from '../components/UserDialog.vue'

const store = useUsersStore()

const isDialogOpen = ref(false)
const editData = ref<any>(null)
const first = ref(0)

onMounted(() => {
  store.fetchData()
})

const openAddDialog = () => {
  editData.value = null
  isDialogOpen.value = true
}

const openEditDialog = (user: any) => {
  editData.value = user
  isDialogOpen.value = true
}

const handleSaved = () => {
  isDialogOpen.value = false
}

const getRoleSeverity = (roleName: string) => {
  switch (roleName) {
    case 'SUPER_ADMIN':
      return 'danger'
    case 'BENDAHARA':
      return 'success'
    case 'KETUA_RT':
      return 'warn'
    default:
      return 'secondary'
  }
}
</script>

<template>
  <TemplateList
    title="Kelola Pengguna (Users)"
    description="Pendaftaran pengurus desa dan penetapan hak akses role (RBAC)"
  >
    <template #actions>
      <Button
        label="Tambah User"
        icon="pi pi-user-plus"
        @click="openAddDialog"
      />
    </template>

    <DataTable
      v-model:first="first"
      :value="store.users"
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
        header="Nama Pengguna"
        class="!border-slate-100 dark:!border-zinc-800"
      >
        <template #body="slotProps">
          <div>
            <p class="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {{ slotProps.data.name }}
            </p>
            <p class="text-[10px] text-slate-500 dark:text-zinc-400 mt-0.5">
              {{ slotProps.data.email }}
            </p>
          </div>
        </template>
      </Column>

      <Column
        field="role"
        header="Role / Jabatan"
        class="!border-slate-100 dark:!border-zinc-800"
      >
        <template #body="slotProps">
          <Tag
            :value="slotProps.data.role?.name"
            :severity="getRoleSeverity(slotProps.data.role?.name)"
            class="text-[9px]"
          />
        </template>
      </Column>

      <Column
        field="tenant"
        header="Tenant / Desa"
        class="!border-slate-100 dark:!border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-300"
      >
        <template #body="slotProps">
          {{ slotProps.data.tenant?.name || 'Sistem Global' }}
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
            title="Edit User"
            @click="openEditDialog(slotProps.data)"
          />
        </template>
      </Column>
    </DataTable>
  </TemplateList>

  <UserDialog
    v-model:visible="isDialogOpen"
    :edit-data="editData"
    @saved="handleSaved"
  />
</template>
