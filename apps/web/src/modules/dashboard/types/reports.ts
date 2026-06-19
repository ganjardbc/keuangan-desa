/**
 * Base parameters for all reporting endpoints
 */
export interface BaseReportParams {
  date_from: string // ISO 8601 format: YYYY-MM-DD
  date_to: string // ISO 8601 format: YYYY-MM-DD
}

/**
 * Village finance summary metrics
 */
export interface FinanceSummaryResponse {
  data: {
    totalPemasukan: number
    totalPengeluaran: number
    totalSaldo: number
  }
}

/**
 * Transaction data from backend
 */
export interface TransactionItem {
  id: string
  type: 'pemasukan' | 'pengeluaran'
  title: string
  amount: number
  category: string
  date: string
  kasAccountId: string
  proyekKegiatanId?: string | null
  tenantId: string
  createdAt: string
}

/**
 * List of transactions response
 */
export interface TransactionsListResponse {
  data: TransactionItem[]
}

/**
 * Dashboard consolidated data (for frontend helper)
 */
export interface DashboardData {
  summary: {
    totalPemasukan: number
    totalPengeluaran: number
    totalSaldo: number
  }
  recentTransactions: TransactionItem[]
}
