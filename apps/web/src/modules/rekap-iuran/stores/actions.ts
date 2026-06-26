import api from '@/plugins/axios.ts'

export const actions = {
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
}
