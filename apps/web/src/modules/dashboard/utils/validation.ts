/**
 * Data validation utilities for API responses
 */

import type {
  FinanceSummaryResponse,
  TransactionItem,
  TransactionsListResponse,
} from '@/modules/dashboard/types/reports'

export class DataValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'DataValidationError'
  }
}

function isValidNumber(value: any): boolean {
  if (value === null || value === undefined) return false
  if (typeof value === 'number') {
    return !isNaN(value) && isFinite(value)
  }
  if (typeof value === 'string') {
    const num = Number(value)
    return !isNaN(num) && isFinite(num)
  }
  if (typeof value === 'object' && typeof value.toNumber === 'function') {
    const num = value.toNumber()
    return !isNaN(num) && isFinite(num)
  }
  return false
}

function isValidString(value: any): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

export function validateFinanceSummaryData(
  data: any,
): FinanceSummaryResponse['data'] {
  if (!data || typeof data !== 'object') {
    throw new DataValidationError('Finance summary data is missing or invalid')
  }

  const requiredNumericFields = [
    'totalPemasukan',
    'totalPengeluaran',
    'totalSaldo',
  ]

  for (const field of requiredNumericFields) {
    if (!isValidNumber(data[field])) {
      throw new DataValidationError(
        `Finance summary: '${field}' must be a valid number`,
      )
    }
  }

  return data as FinanceSummaryResponse['data']
}

function validateTransactionItem(item: any, index: number): TransactionItem {
  if (!item || typeof item !== 'object') {
    throw new DataValidationError(
      `Transaction item at index ${index} is missing or invalid`,
    )
  }

  if (!isValidString(item.id)) {
    throw new DataValidationError(
      `Transaction item at index ${index}: 'id' must be a valid string`,
    )
  }

  if (item.type !== 'pemasukan' && item.type !== 'pengeluaran') {
    throw new DataValidationError(
      `Transaction item at index ${index}: 'type' must be either 'pemasukan' or 'pengeluaran'`,
    )
  }

  if (!isValidNumber(item.amount)) {
    throw new DataValidationError(
      `Transaction item at index ${index}: 'amount' must be a valid number`,
    )
  }

  return item as TransactionItem
}

export function validateTransactionsListData(
  data: any,
): TransactionsListResponse['data'] {
  if (!Array.isArray(data)) {
    throw new DataValidationError('Transactions list data must be an array')
  }

  return data.map((item, index) => validateTransactionItem(item, index))
}
