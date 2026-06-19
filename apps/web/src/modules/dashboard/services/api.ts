import api from '@/plugins/axios.ts'
import type {
  BaseReportParams,
  FinanceSummaryResponse,
  TransactionsListResponse,
  DashboardData,
} from '@/modules/dashboard/types/reports'
import {
  validateFinanceSummaryData,
  validateTransactionsListData,
  DataValidationError,
} from '@/modules/dashboard/utils/validation'

const TRANSACTIONS_BASE_PATH = '/transactions'

/**
 * Fetch finance summary (pemasukan, pengeluaran, saldo)
 */
export async function getFinanceSummary(): Promise<
  FinanceSummaryResponse['data']
> {
  try {
    const response = await api.get<FinanceSummaryResponse['data']>(
      `${TRANSACTIONS_BASE_PATH}/stats`,
    )

    // Validate response data structure
    const validatedData = validateFinanceSummaryData(response.data)
    return validatedData
  } catch (error) {
    if (error instanceof DataValidationError) {
      throw new Error(`Data format error: ${error.message}`)
    }
    throw error
  }
}

/**
 * Fetch recent transactions
 */
export async function getRecentTransactions(
  params?: BaseReportParams,
): Promise<TransactionsListResponse['data']> {
  try {
    const response = await api.get<TransactionsListResponse['data']>(
      TRANSACTIONS_BASE_PATH,
      { params },
    )

    // Validate response data structure
    const validatedData = validateTransactionsListData(response.data)
    return validatedData
  } catch (error) {
    if (error instanceof DataValidationError) {
      throw new Error(`Data format error: ${error.message}`)
    }
    throw error
  }
}

/**
 * Fetch consolidated dashboard data
 */
export async function getDashboardOverview(): Promise<DashboardData> {
  const [summary, transactions] = await Promise.all([
    getFinanceSummary(),
    getRecentTransactions(),
  ])

  return {
    summary,
    recentTransactions: transactions.slice(0, 5), // Only top 5
  }
}

// Deprecated or removed: sales, products, and outlet specific endpoints
// These no longer exist in the village finance API.
