<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Checkbox from 'primevue/checkbox'
import InputText from 'primevue/inputtext'
import Tag from 'primevue/tag'
import TemplateList from '@/components/TemplateList.vue'
import RoleDialog from '../components/RoleDialog.vue'
import { useRolesStore } from '@/modules/roles/stores'
import type { Role, Permission } from '../stores/state'

const store = useRolesStore()

const first = ref(0)
const selectedRole = ref<Role | null>(null)
const selectedPermissionIds = ref<string[]>([])
const searchQuery = ref('')
const saveLoading = ref(false)
const successMsg = ref('')
const errorMsg = ref('')
const isRoleDialogOpen = ref(false)

onMounted(() => {
  store.fetchData()
})

const selectRole = (role: Role) => {
  selectedRole.value = role
  selectedPermissionIds.value = role.rolePermissions.map(
    (rp) => rp.permissionId,
  )
  successMsg.value = ''
  errorMsg.value = ''
}

const handleRoleCreated = (newRole: Role) => {
  selectRole(newRole)
  successMsg.value = `Peran baru "${newRole.name}" berhasil dibuat!`
}

const getCategoryLabel = (name: string) => {
  const prefix = name.split(':')[0]
  switch (prefix) {
    case 'transaction':
      return 'Manajemen Transaksi Kas'
    case 'warga':
      return 'Manajemen Warga & Iuran'
    case 'report':
      return 'Laporan & Ekspor Jurnal'
    default:
      return 'Fitur Umum / Sistem'
  }
}

const getCategoryColor = (name: string) => {
  const prefix = name.split(':')[0]
  switch (prefix) {
    case 'transaction':
      return 'bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-400 border-violet-100 dark:border-violet-900/30'
    case 'warga':
      return 'bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400 border-teal-100 dark:border-teal-900/30'
    case 'report':
      return 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/30'
    default:
      return 'bg-slate-50 dark:bg-zinc-800/50 text-slate-700 dark:text-zinc-300 border-slate-100 dark:border-zinc-700/50'
  }
}

const getCategoryIcon = (name: string) => {
  const prefix = name.split(':')[0]
  switch (prefix) {
    case 'transaction':
      return 'pi pi-list'
    case 'warga':
      return 'pi pi-users'
    case 'report':
      return 'pi pi-file-pdf'
    default:
      return 'pi pi-cog'
  }
}

const groupedPermissions = computed(() => {
  const groups: Record<string, Permission[]> = {}
  const filtered = searchQuery.value
    ? store.permissions.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.value.toLowerCase()),
      )
    : store.permissions

  filtered.forEach((p) => {
    const cat = getCategoryLabel(p.name)
    if (!groups[cat]) groups[cat] = []
    groups[cat].push(p)
  })
  return groups
})

const handleSave = async () => {
  if (!selectedRole.value) return
  saveLoading.value = true
  successMsg.value = ''
  errorMsg.value = ''
  try {
    await store.saveRolePermissions(
      selectedRole.value.id,
      selectedPermissionIds.value,
    )
    successMsg.value = `Hak akses untuk peran "${selectedRole.value.name}" diperbarui!`
  } catch {
    errorMsg.value = store.error || 'Gagal menyimpan konfigurasi hak akses.'
  } finally {
    saveLoading.value = false
  }
}

const getRoleBadgeSeverity = (roleName: string) => {
  switch (roleName) {
    case 'SUPER_ADMIN':
      return 'danger'
    case 'BENDAHARA':
      return 'success'
    case 'KETUA_RT':
      return 'info'
    default:
      return 'secondary'
  }
}
</script>

<template>
  <TemplateList
    title="Kelola Role & Hak Akses (RBAC)"
    description="Petakan otorisasi modul fitur untuk setiap peran pengguna"
  >
    <div
      v-if="successMsg"
      class="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-2xl p-4 text-xs font-semibold flex items-center gap-2 shadow-sm mb-4 animate-fade-in"
    >
      <i class="pi pi-check-circle text-sm"></i>
      <span>{{ successMsg }}</span>
    </div>

    <div
      v-if="errorMsg"
      class="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-rose-700 dark:text-rose-450 rounded-2xl p-4 text-xs font-semibold flex items-center gap-2 shadow-sm mb-4 animate-fade-in"
    >
      <i class="pi pi-exclamation-circle text-sm"></i>
      <span>{{ errorMsg }}</span>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-[1fr_1.3fr] gap-6 items-start">
      <Card>
        <template #title>
          <div class="flex items-center justify-between px-2 pt-2">
            <div class="flex items-center gap-2">
              <div
                class="h-8 w-8 rounded-lg bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400 flex items-center justify-center"
              >
                <i class="pi pi-shield text-sm"></i>
              </div>
              <h2 class="text-sm font-bold text-slate-900 dark:text-zinc-100">
                Daftar Peran
              </h2>
            </div>
            <Button
              icon="pi pi-plus"
              severity="secondary"
              text
              size="small"
              @click="isRoleDialogOpen = true"
            />
          </div>
        </template>
        <template #content>
          <DataTable
            v-model:selection="selectedRole"
            :value="store.roles"
            :loading="store.loading"
            selection-mode="single"
            class="w-full mt-2"
            responsive-layout="scroll"
            @row-select="(e) => selectRole(e.data)"
          >
            <Column
              header="No."
              class="w-12 text-center text-xs font-semibold text-slate-500 dark:text-zinc-400"
            >
              <template #body="slotProps">{{
                first + slotProps.index + 1
              }}</template>
            </Column>
            <Column field="name" header="Nama Peran">
              <template #body="{ data }">
                <div class="flex flex-col gap-1">
                  <div class="flex items-center gap-2">
                    <span
                      class="font-bold text-slate-800 dark:text-zinc-200 text-xs font-mono"
                      >{{ data.name }}</span
                    >
                    <Tag
                      :value="data.name"
                      :severity="getRoleBadgeSeverity(data.name)"
                      class="!text-[9px]"
                    />
                  </div>
                  <span
                    class="text-[11px] text-slate-500 dark:text-zinc-400 line-clamp-1"
                    >{{ data.description || '-' }}</span
                  >
                </div>
              </template>
            </Column>
            <Column header="Izin" class="text-center w-20">
              <template #body="{ data }">
                <Tag
                  :value="`${data.rolePermissions?.length || 0}`"
                  severity="secondary"
                  class="text-xs"
                />
              </template>
            </Column>
          </DataTable>
        </template>
      </Card>

      <Card>
        <template #content>
          <div
            v-if="!selectedRole"
            class="flex flex-col items-center justify-center py-20 text-center space-y-4 px-6"
          >
            <div
              class="h-16 w-16 rounded-2xl bg-slate-50 dark:bg-zinc-900/50 text-slate-400 dark:text-zinc-500 border border-dashed border-slate-200 dark:border-zinc-800 flex items-center justify-center text-2xl"
            >
              <i class="pi pi-key"></i>
            </div>
            <h3 class="text-sm font-bold text-slate-800 dark:text-zinc-100">
              Pilih Peran Terlebih Dahulu
            </h3>
          </div>

          <div v-else class="space-y-6 animate-fade-in">
            <div
              class="flex items-start justify-between border-b border-slate-100 dark:border-zinc-800 pb-4"
            >
              <div class="flex items-center gap-2">
                <h3 class="text-sm font-bold text-slate-900 dark:text-zinc-100">
                  Hak Akses
                </h3>
                <Tag
                  :value="selectedRole.name"
                  :severity="getRoleBadgeSeverity(selectedRole.name)"
                  class="!text-[9px]"
                />
              </div>
              <div class="flex gap-2">
                <Button
                  label="Pilih Semua"
                  icon="pi pi-check"
                  size="small"
                  text
                  @click="
                    selectedPermissionIds = store.permissions.map((p) => p.id)
                  "
                />
                <Button
                  label="Reset"
                  severity="secondary"
                  icon="pi pi-refresh"
                  size="small"
                  text
                  @click="selectedPermissionIds = []"
                />
              </div>
            </div>

            <div class="relative">
              <i
                class="pi pi-search absolute left-3 top-2.5 text-slate-400 text-xs"
              ></i>
              <InputText
                v-model="searchQuery"
                placeholder="Cari izin akses..."
                class="w-full !pl-8 !bg-slate-50 dark:!bg-dark !border-slate-100 dark:!border-zinc-800 text-slate-900 dark:text-zinc-100 text-xs"
              />
            </div>

            <div class="space-y-6 max-h-[400px] overflow-y-auto pr-1">
              <div
                v-for="(perms, category) in groupedPermissions"
                :key="category"
                class="space-y-2.5"
              >
                <div
                  class="flex items-center gap-2 border-b border-slate-50 dark:border-zinc-800 pb-1"
                >
                  <div
                    class="h-6 w-6 rounded-md flex items-center justify-center border"
                    :class="getCategoryColor(perms[0].name)"
                  >
                    <i
                      :class="getCategoryIcon(perms[0].name)"
                      class="text-[10px]"
                    ></i>
                  </div>
                  <h4
                    class="text-xs font-bold text-slate-700 dark:text-zinc-300"
                  >
                    {{ category }}
                  </h4>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-2 pl-1">
                  <div
                    v-for="p in perms"
                    :key="p.id"
                    class="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-dark-secondary border border-slate-100 dark:border-zinc-800 hover:border-slate-200 dark:hover:border-zinc-700 cursor-pointer"
                    @click="
                      selectedPermissionIds.includes(p.id)
                        ? (selectedPermissionIds = selectedPermissionIds.filter(
                            (id) => id !== p.id,
                          ))
                        : selectedPermissionIds.push(p.id)
                    "
                  >
                    <Checkbox
                      v-model="selectedPermissionIds"
                      :value="p.id"
                      class="mt-0.5"
                      @click.stop
                    />
                    <div class="flex flex-col gap-0.5">
                      <span
                        class="text-[11px] font-bold text-slate-800 dark:text-zinc-200 font-mono"
                        >{{ p.name }}</span
                      >
                      <span
                        class="text-[10px] text-slate-500 dark:text-zinc-400 leading-normal"
                        >{{ p.description }}</span
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              class="border-t border-slate-100 dark:border-zinc-800 pt-4 flex justify-end"
            >
              <Button
                :label="saveLoading ? 'Menyimpan...' : 'Simpan Hak Akses'"
                :disabled="saveLoading"
                icon="pi pi-save"
                @click="handleSave"
              />
            </div>
          </div>
        </template>
      </Card>
    </div>
  </TemplateList>

  <RoleDialog v-model:visible="isRoleDialogOpen" @created="handleRoleCreated" />
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.25s ease-out forwards;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
