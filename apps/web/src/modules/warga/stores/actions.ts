import api from '@/plugins/axios.ts'
import type { Warga } from './state'

export const actions = {
  async fetchWarga(this: any) {
    this.loading = true
    this.error = null
    try {
      const response = await api.get('/warga')
      this.wargaList = response.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat data warga.'
    } finally {
      this.loading = false
    }
  },

  async fetchRekapIuran(this: any, year: number) {
    this.loading = true
    this.error = null
    try {
      const response = await api.get(`/warga/rekap-iuran/${year}`)
      this.rekapList = response.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat rekap iuran.'
    } finally {
      this.loading = false
    }
  },

  async payIuran(
    this: any,
    wargaId: string,
    paymentData: {
      jenisIuranId: string
      month: number
      year: number
      amountPaid: number
      kasAccountId?: string
    },
  ) {
    this.loading = true
    try {
      await api.post(`/warga/${wargaId}/pembayaran`, paymentData)
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal merekam pembayaran iuran.'
      return false
    } finally {
      this.loading = false
    }
  },

  async payIuranBulk(
    this: any,
    wargaId: string,
    bulkData: {
      payments: {
        jenisIuranId: string
        month: number
        year: number
        amountPaid: number
      }[]
      kasAccountId?: string
    },
  ) {
    this.loading = true
    try {
      await api.post(`/warga/${wargaId}/pembayaran/bulk`, bulkData)
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal merekam pembayaran iuran massal.'
      return false
    } finally {
      this.loading = false
    }
  },

  async payIuranBulkAll(
    this: any,
    bulkAllData: {
      wargaIds: string[]
      jenisIuranId: string
      month: number
      year: number
      kasAccountId?: string
    },
  ) {
    this.loading = true
    try {
      await api.post(`/warga/pembayaran/bulk-all`, bulkAllData)
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message ||
        'Gagal merekam pembayaran iuran massal warga.'
      return false
    } finally {
      this.loading = false
    }
  },

  async addWarga(this: any, warga: Omit<Warga, 'id' | 'isActive'>) {
    this.loading = true
    try {
      await api.post('/warga', warga)
      await this.fetchWarga()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menambahkan warga.'
      return false
    } finally {
      this.loading = false
    }
  },

  async updateWarga(this: any, id: string, warga: Partial<Warga>) {
    this.loading = true
    try {
      await api.put(`/warga/${id}`, warga)
      await this.fetchWarga()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal mengedit warga.'
      return false
    } finally {
      this.loading = false
    }
  },

  async deleteWarga(this: any, id: string) {
    this.loading = true
    try {
      await api.delete(`/warga/${id}`)
      await this.fetchWarga()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menghapus warga.'
      return false
    } finally {
      this.loading = false
    }
  },

  async toggleWargaStatus(this: any, id: string) {
    try {
      await api.patch(`/warga/${id}/toggle`, {})
      await this.fetchWarga()
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal mengubah status.'
    }
  },

  async assignIuran(
    this: any,
    wargaId: string,
    mapping: { jenisIuranId: string; customAmount?: number | null },
  ) {
    try {
      await api.post(`/warga/${wargaId}/iuran`, mapping)
      await this.fetchWarga()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memetakan iuran.'
      return false
    }
  },

  async unassignIuran(this: any, wargaId: string, jenisIuranId: string) {
    try {
      await api.delete(`/warga/${wargaId}/iuran/${jenisIuranId}`)
      await this.fetchWarga()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menghapus pemetaan.'
      return false
    }
  },

  async assignIuranBulk(
    this: any,
    bulkMapping: {
      wargaIds: string[]
      jenisIuranId: string
      customAmount?: number | null
    },
  ) {
    this.loading = true
    try {
      await api.post(`/warga/iuran/bulk`, bulkMapping)
      await this.fetchWarga()
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal memetakan iuran massal.'
      return false
    } finally {
      this.loading = false
    }
  },
}
