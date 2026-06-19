import api from '@/plugins/axios.ts'
import type { JenisIuran } from './state'

export const actions = {
  async fetchJenisIuran(this: any) {
    this.loading = true
    this.error = null
    try {
      const response = await api.get('/jenis-iuran')
      this.jenisIuranList = response.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat jenis iuran.'
    } finally {
      this.loading = false
    }
  },

  async addJenisIuran(this: any, data: Omit<JenisIuran, 'id'>) {
    this.loading = true
    try {
      await api.post('/jenis-iuran', data)
      await this.fetchJenisIuran()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal membuat jenis iuran.'
      return false
    } finally {
      this.loading = false
    }
  },

  async updateJenisIuran(this: any, id: string, data: Partial<JenisIuran>) {
    this.loading = true
    try {
      await api.put(`/jenis-iuran/${id}`, data)
      await this.fetchJenisIuran()
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal memperbarui jenis iuran.'
      return false
    } finally {
      this.loading = false
    }
  },

  async deleteJenisIuran(this: any, id: string) {
    this.loading = true
    try {
      await api.delete(`/jenis-iuran/${id}`)
      await this.fetchJenisIuran()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menghapus jenis iuran.'
      return false
    } finally {
      this.loading = false
    }
  },
}
