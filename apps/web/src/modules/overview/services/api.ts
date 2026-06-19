import api from '@/plugins/axios.ts'

/** Financial stats: totalPemasukan, totalPengeluaran, totalSaldo */
export const getOverviewStats = async () => {
  return await api.get('/transactions/stats')
}

/** Full transaction list (used for charts) */
export const getOverviewTransactions = async () => {
  return await api.get('/transactions')
}

/** Warga list (used for resident counts) */
export const getOverviewWarga = async () => {
  return await api.get('/warga')
}

/** Kas accounts (total balance per account) */
export const getOverviewKasAccounts = async () => {
  return await api.get('/kas-accounts')
}

/** Proyek Kegiatan list (budget vs spent) */
export const getOverviewProjects = async () => {
  return await api.get('/proyek-kegiatan')
}
