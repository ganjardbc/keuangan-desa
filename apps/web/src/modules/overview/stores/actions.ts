import {
  getOverviewStats,
  getOverviewTransactions,
  getOverviewWarga,
  getOverviewKasAccounts,
  getOverviewProjects,
} from '../services/api'

export const actions = {
  async fetchAll(this: any) {
    this.loading = true
    this.error = null
    try {
      const [statsRes, txRes, wargaRes, kasRes, projectRes] = await Promise.all(
        [
          getOverviewStats(),
          getOverviewTransactions(),
          getOverviewWarga(),
          getOverviewKasAccounts(),
          getOverviewProjects(),
        ],
      )
      this.stats = statsRes.data
      this.transactions = txRes.data
      this.wargaList = wargaRes.data
      this.kasAccounts = kasRes.data
      this.projects = projectRes.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat data ringkasan.'
    } finally {
      this.loading = false
    }
  },
}
