<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useUsersStore } from '@/modules/users/stores'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Button from 'primevue/button'

const store = useUsersStore()

const props = defineProps<{
  editData: any
}>()

const emit = defineEmits<{
  (e: 'saved'): void
}>()

const visible = defineModel<boolean>('visible', { default: false })

const name = ref('')
const email = ref('')
const password = ref('')
const selectedRoleId = ref('')
const selectedTenantId = ref('')
const submitLoading = ref(false)
const errorMsg = ref('')

onMounted(() => {
  resetForm()
})

watch(
  () => props.editData,
  () => {
    resetForm()
  },
)

const resetForm = () => {
  if (props.editData) {
    name.value = props.editData.name
    email.value = props.editData.email
    password.value = ''
    selectedRoleId.value = props.editData.roleId
    selectedTenantId.value = props.editData.tenantId
  } else {
    name.value = ''
    email.value = ''
    password.value = ''
    selectedRoleId.value = store.roles.length > 0 ? store.roles[0].id : ''
    selectedTenantId.value = store.tenants.length > 0 ? store.tenants[0].id : ''
  }
  errorMsg.value = ''
}

const handleSubmit = async () => {
  if (
    !name.value ||
    !email.value ||
    !selectedRoleId.value ||
    !selectedTenantId.value
  )
    return
  if (!props.editData && !password.value) {
    errorMsg.value = 'Password wajib diisi untuk user baru.'
    return
  }

  submitLoading.value = true
  errorMsg.value = ''

  const payload: any = {
    name: name.value,
    email: email.value,
    roleId: selectedRoleId.value,
    tenantId: selectedTenantId.value,
  }
  if (password.value) payload.pass = password.value

  let success = false
  if (props.editData?.id) {
    success = await store.editUser(props.editData.id, payload)
  } else {
    success = await store.addUser(payload)
  }

  submitLoading.value = false
  if (success) {
    visible.value = false
    emit('saved')
  } else {
    errorMsg.value = store.error || 'Gagal menyimpan user.'
  }
}
</script>

<template>
  <Dialog
    v-model:visible="visible"
    :header="editData ? 'Ubah Akun Pengguna' : 'Tambah Pengguna Baru'"
    modal
    class="w-full max-w-md bg-white dark:bg-dark-secondary border border-slate-200 dark:border-zinc-800 rounded-2xl text-slate-900 dark:text-zinc-100"
  >
    <form class="space-y-5 pt-4" @submit.prevent="handleSubmit">
      <div
        v-if="errorMsg"
        class="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-rose-600 dark:text-rose-455 rounded-xl p-3 text-xs text-center font-medium"
      >
        {{ errorMsg }}
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Nama Lengkap</label
        >
        <InputText
          v-model="name"
          placeholder="Contoh: Budi Prasetyo"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm"
          required
        />
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Alamat Email</label
        >
        <InputText
          v-model="email"
          type="email"
          placeholder="Contoh: budi@desa.id"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm"
          required
        />
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
        >
          {{
            editData
              ? 'Ubah Kata Sandi (Kosongkan jika tidak diubah)'
              : 'Kata Sandi'
          }}
        </label>
        <InputText
          v-model="password"
          type="password"
          placeholder="••••••••"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm"
          :required="!editData"
        />
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Role / Hak Akses</label
        >
        <Select
          v-model="selectedRoleId"
          :options="store.roles"
          option-value="id"
          option-label="name"
          placeholder="Pilih Role"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 rounded-xl text-sm"
          required
        />
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Penugasan Tenant (Desa/RT)</label
        >
        <Select
          v-model="selectedTenantId"
          :options="store.tenants"
          option-value="id"
          option-label="name"
          placeholder="Pilih Tenant/Desa"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 rounded-xl text-sm"
          required
        />
      </div>

      <div class="flex items-center gap-3 justify-end mt-6">
        <Button
          label="Batal"
          severity="secondary"
          text
          @click="visible = false"
        />
        <Button type="submit" :loading="submitLoading" label="Simpan" />
      </div>
    </form>
  </Dialog>
</template>
