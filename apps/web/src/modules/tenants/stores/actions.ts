import { getTenants, createTenant, updateTenant } from '../services/api'

export const actions = {
  async fetchTenants(this: any) {
    this.loading = true
    this.error = null
    try {
      const response = await getTenants()
      this.tenants = response.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat tenants.'
    } finally {
      this.loading = false
    }
  },

  async addTenant(this: any, payload: any) {
    this.loading = true
    this.error = null
    try {
      await createTenant(payload)
      await this.fetchTenants()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menyimpan tenant.'
      return false
    } finally {
      this.loading = false
    }
  },

  async editTenant(this: any, id: string, payload: any) {
    this.loading = true
    this.error = null
    try {
      await updateTenant(id, payload)
      await this.fetchTenants()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal mengubah tenant.'
      return false
    } finally {
      this.loading = false
    }
  },
}
