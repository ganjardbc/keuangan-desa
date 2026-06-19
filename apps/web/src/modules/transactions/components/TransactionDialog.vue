<script setup lang="ts">
import Dialog from 'primevue/dialog'
import TransactionForm from './TransactionForm.vue'

defineProps<{
  editData: any
}>()

const emit = defineEmits<{
  (e: 'saved'): void
}>()

const visible = defineModel<boolean>('visible', { default: false })

const handleSaved = () => {
  visible.value = false
  emit('saved')
}
</script>

<template>
  <Dialog
    v-model:visible="visible"
    :header="editData ? 'Ubah Transaksi' : 'Catat Transaksi Baru'"
    modal
    :dismissable-mask="true"
    class="w-full max-w-2xl bg-white dark:bg-dark-secondary border border-slate-200 dark:border-zinc-800 rounded-2xl text-slate-900 dark:text-zinc-100 animate-fade-in"
  >
    <TransactionForm
      :edit-data="editData"
      @saved="handleSaved"
      @cancel="visible = false"
    />
  </Dialog>
</template>
