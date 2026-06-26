export interface KasAccount {
  id: string
  name: string
  accountNumber?: string
  balance: number
}

export interface Transaction {
  id: string
  type: 'pemasukan' | 'pengeluaran'
  title: string
  amount: number
  category: string
  date: string
  reference?: string
  kasAccountId?: string
  kasAccount?: KasAccount
  proyekKegiatanId?: string
}

export interface Stats {
  totalPemasukan: number
  totalPengeluaran: number
  totalSaldo: number
}

export function state() {
  return {
    transactions: [] as Transaction[],
    kasAccounts: [] as KasAccount[],
    stats: {
      totalPemasukan: 0,
      totalPengeluaran: 0,
      totalSaldo: 0,
    } as Stats,
    loading: false,
    error: null as string | null,
  }
}
