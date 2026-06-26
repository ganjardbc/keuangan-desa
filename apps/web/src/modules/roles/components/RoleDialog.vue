<script setup lang="ts">
import { ref } from 'vue'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import { useRolesStore } from '@/modules/roles/stores'

const emit = defineEmits(['created'])
const visible = defineModel<boolean>('visible', { default: false })

const store = useRolesStore()
const newRoleName = ref('')
const newRoleDescription = ref('')
const loading = ref(false)
const errorMsg = ref('')

const handleCreate = async () => {
  if (!newRoleName.value) return
  loading.value = true
  errorMsg.value = ''
  try {
    const createdRole = await store.addRole({
      name: newRoleName.value,
      description: newRoleDescription.value || undefined,
    })
    visible.value = false
    emit('created', createdRole)
    newRoleName.value = ''
    newRoleDescription.value = ''
  } catch (err: any) {
    errorMsg.value = err.response?.data?.message || 'Gagal membuat peran baru.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <Dialog
    v-model:visible="visible"
    header="Tambah Peran Baru"
    :modal="true"
    :draggable="false"
    class="w-full max-w-md p-fluid rounded-2xl bg-white dark:bg-dark-secondary border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 shadow-xl"
  >
    <form class="space-y-4 mt-2" @submit.prevent="handleCreate">
      <div
        v-if="errorMsg"
        class="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-lg text-xs font-medium border border-rose-100 dark:border-rose-900/30"
      >
        {{ errorMsg }}
      </div>

      <div class="flex flex-col gap-2">
        <label
          for="roleName"
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Nama Peran</label
        >
        <InputText
          id="roleName"
          v-model="newRoleName"
          placeholder="Contoh: Sekretaris RT"
          required
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm"
        />
        <span class="text-[10px] text-slate-400 dark:text-zinc-500"
          >Nama peran akan otomatis diubah menjadi format UPPER_SNAKE_CASE di
          backend.</span
        >
      </div>

      <div class="flex flex-col gap-2">
        <label
          for="roleDesc"
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Deskripsi (Opsional)</label
        >
        <InputText
          id="roleDesc"
          v-model="newRoleDescription"
          placeholder="Contoh: Hak akses mengelola surat-menyurat RT"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm"
        />
      </div>

      <div
        class="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-zinc-800 mt-6"
      >
        <Button
          type="button"
          label="Batal"
          severity="secondary"
          text
          @click="visible = false"
        />
        <Button
          type="submit"
          :label="loading ? 'Menyimpan...' : 'Simpan'"
          :disabled="loading"
        />
      </div>
    </form>
  </Dialog>
</template>
