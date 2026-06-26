import { describe, it, expect } from 'vitest'
import {
  validateFinanceSummaryData,
  validateTransactionsListData,
  DataValidationError,
} from '@/modules/dashboard/utils/validation'

describe('Data Validation Utilities', () => {
  describe('validateFinanceSummaryData', () => {
    it('should accept valid finance summary data', () => {
      const validData = {
        totalPemasukan: 1000000,
        totalPengeluaran: 150000,
        totalSaldo: 850000,
      }

      expect(() => validateFinanceSummaryData(validData)).not.toThrow()
      const result = validateFinanceSummaryData(validData)
      expect(result).toEqual(validData)
    })

    it('should reject data with missing numeric fields', () => {
      const invalidData = {
        totalPemasukan: 1000000,
        // missing totalPengeluaran
        totalSaldo: 850000,
      }

      expect(() => validateFinanceSummaryData(invalidData)).toThrow(
        DataValidationError,
      )
      expect(() => validateFinanceSummaryData(invalidData)).toThrow(
        /totalPengeluaran/,
      )
    })
  })

  describe('validateTransactionsListData', () => {
    it('should accept valid transactions data', () => {
      const validData = [
        {
          id: 'tx-1',
          type: 'pemasukan',
          title: 'Title',
          amount: 5000,
        },
      ]

      expect(() => validateTransactionsListData(validData)).not.toThrow()
    })

    it('should reject non-array data', () => {
      expect(() => validateTransactionsListData({})).toThrow(
        DataValidationError,
      )
    })

    it('should reject items with invalid type', () => {
      const invalidData = [
        {
          id: 'tx-1',
          type: 'INVALID',
          title: 'Title',
          amount: 5000,
        },
      ]

      expect(() => validateTransactionsListData(invalidData)).toThrow(
        DataValidationError,
      )
      expect(() => validateTransactionsListData(invalidData)).toThrow(
        /pemasukan/,
      )
    })
  })
})
