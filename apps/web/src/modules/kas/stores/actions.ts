import api from '@/plugins/axios.ts'

export const actions = {
  async fetchKasAccounts(this: any) {
    this.loading = true
    try {
      const response = await api.get('/kas-accounts')
      this.kasAccounts = response.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat akun kas.'
    } finally {
      this.loading = false
    }
  },

  async createKasAccount(
    this: any,
    account: {
      name: string
      accountNumber?: string
      balance?: number
    },
  ) {
    this.loading = true
    try {
      await api.post('/kas-accounts', account)
      await this.fetchKasAccounts()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal membuat akun kas.'
      return false
    } finally {
      this.loading = false
    }
  },

  async updateKasAccount(
    this: any,
    id: string,
    account: { name: string; accountNumber?: string; balance?: number },
  ) {
    this.loading = true
    try {
      await api.put(`/kas-accounts/${id}`, account)
      await this.fetchKasAccounts()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal mengupdate akun kas.'
      return false
    } finally {
      this.loading = false
    }
  },

  async deleteKasAccount(this: any, id: string) {
    this.loading = true
    try {
      await api.delete(`/kas-accounts/${id}`)
      await this.fetchKasAccounts()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menghapus akun kas.'
      return false
    } finally {
      this.loading = false
    }
  },
}
