import api from '@/plugins/axios.ts'
import { useAuthStore } from '@/modules/auth/stores/auth'

export const actions = {
  async fetchSettings(this: any) {
    this.loading = true
    this.error = null
    try {
      const response = await api.get('/tenant/settings')
      this.waReceiptTemplate = response.data.waReceiptTemplate || ''
      this.pdfHeaderTemplate = response.data.pdfHeaderTemplate || ''
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal memuat pengaturan kuitansi.'
    } finally {
      this.loading = false
    }
  },

  async saveSettings(
    this: any,
    payload: { waReceiptTemplate: string; pdfHeaderTemplate: string },
  ) {
    this.submitLoading = true
    this.error = null
    this.successMessage = null
    const authStore = useAuthStore()
    try {
      await api.put('/tenant/settings', payload)

      this.waReceiptTemplate = payload.waReceiptTemplate
      this.pdfHeaderTemplate = payload.pdfHeaderTemplate

      // Update local store/storage as well
      if (authStore.user?.tenant) {
        authStore.user.tenant.waReceiptTemplate = payload.waReceiptTemplate
        authStore.user.tenant.pdfHeaderTemplate = payload.pdfHeaderTemplate
        localStorage.setItem('user', JSON.stringify(authStore.user))
      }

      this.successMessage = 'Pengaturan kuitansi berhasil disimpan!'
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal menyimpan pengaturan kuitansi.'
      return false
    } finally {
      this.submitLoading = false
    }
  },
}
