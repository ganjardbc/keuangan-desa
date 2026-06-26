export interface OverviewStats {
  totalPemasukan: number
  totalPengeluaran: number
  totalSaldo: number
}

export interface OverviewWarga {
  id: string
  name: string
  houseNumber: string
  status: string
  isActive: boolean
}

export interface OverviewKasAccount {
  id: string
  name: string
  accountNumber?: string
  balance: number
}

export interface OverviewProject {
  id: string
  name: string
  budgetLimit: number
  status: string
  spent: number
  remaining: number
  startDate?: string
  endDate?: string
}

export interface OverviewTransaction {
  id: string
  type: 'pemasukan' | 'pengeluaran'
  title: string
  amount: number
  category: string
  date: string
}

export function state() {
  return {
    stats: {
      totalPemasukan: 0,
      totalPengeluaran: 0,
      totalSaldo: 0,
    } as OverviewStats,
    transactions: [] as OverviewTransaction[],
    wargaList: [] as OverviewWarga[],
    kasAccounts: [] as OverviewKasAccount[],
    projects: [] as OverviewProject[],
    loading: false,
    error: null as string | null,
  }
}
