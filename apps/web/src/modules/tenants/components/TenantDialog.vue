<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useTenantsStore } from '@/modules/tenants/stores'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import SelectButton from 'primevue/selectbutton'
import Button from 'primevue/button'

const store = useTenantsStore()

const props = defineProps<{
  editData: any
}>()

const emit = defineEmits<{
  (e: 'saved'): void
}>()

const visible = defineModel<boolean>('visible', { default: false })

const name = ref('')
const code = ref('')
const address = ref('')
const isActive = ref(true)
const submitLoading = ref(false)
const errorMsg = ref('')

const statusOptions = ref([
  { label: 'Aktif', value: true },
  { label: 'Non-Aktif', value: false },
])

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
    code.value = props.editData.code
    address.value = props.editData.address || ''
    isActive.value = props.editData.isActive
  } else {
    name.value = ''
    code.value = ''
    address.value = ''
    isActive.value = true
  }
  errorMsg.value = ''
}

const handleSubmit = async () => {
  if (!name.value || !code.value) return
  submitLoading.value = true
  errorMsg.value = ''

  const payload = {
    name: name.value,
    code: code.value.toUpperCase().replace(/\s+/g, '-'),
    address: address.value || undefined,
    isActive: isActive.value,
  }

  let success = false
  if (props.editData?.id) {
    success = await store.editTenant(props.editData.id, payload)
  } else {
    success = await store.addTenant(payload)
  }

  submitLoading.value = false
  if (success) {
    visible.value = false
    emit('saved')
  } else {
    errorMsg.value = store.error || 'Gagal menyimpan tenant.'
  }
}
</script>

<template>
  <Dialog
    v-model:visible="visible"
    :header="editData ? 'Ubah Detail Tenant' : 'Tambah Tenant Baru'"
    modal
    class="w-full max-w-md bg-white dark:bg-dark-secondary border border-slate-200 dark:border-zinc-800 rounded-2xl text-slate-900 dark:text-zinc-100"
  >
    <form class="space-y-5 pt-4" @submit.prevent="handleSubmit">
      <div
        v-if="errorMsg"
        class="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 text-rose-600 dark:text-rose-450 rounded-xl p-3 text-xs text-center font-medium"
      >
        {{ errorMsg }}
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Nama Komunitas/RT/Desa</label
        >
        <InputText
          v-model="name"
          placeholder="Contoh: Desa Sukamaju (RT 03)"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm"
          required
        />
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Kode Tenant (Unik)</label
        >
        <InputText
          v-model="code"
          :disabled="!!editData"
          placeholder="Contoh: DS-SUKAMAJU"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm font-mono uppercase"
          required
        />
        <span class="text-[9px] text-slate-400 dark:text-zinc-500"
          >Digunakan untuk akses portal transparansi publik:
          /transparansi/{KODE}</span
        >
      </div>

      <div class="flex flex-col gap-2">
        <label
          class="text-xs font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider"
          >Alamat Lengkap</label
        >
        <InputText
          v-model="address"
          placeholder="Contoh: Kecamatan Caringin, Bogor"
          class="w-full !bg-white dark:!bg-dark !border-slate-200 dark:!border-zinc-800 !text-slate-900 dark:!text-zinc-100 placeholder-slate-400 dark:placeholder-zinc-500 rounded-xl text-sm"
        />
      </div>

      <div
        v-if="editData"
        class="flex items-center justify-between bg-slate-50 dark:bg-zinc-900/50 border border-slate-200 dark:border-zinc-800 p-3 rounded-xl"
      >
        <span class="text-xs font-semibold text-slate-700 dark:text-zinc-300"
          >Status Aktif Tenant</span
        >
        <SelectButton
          v-model="isActive"
          :options="statusOptions"
          option-label="label"
          option-value="value"
          :allow-empty="false"
          class="text-xs"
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
