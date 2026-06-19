import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  getFinanceSummary,
  getRecentTransactions,
} from '@/modules/dashboard/services/api'
import api from '@/plugins/axios'

// Mock the axios instance
vi.mock('@/plugins/axios', () => ({
  default: {
    get: vi.fn(),
  },
}))

describe('API Service Data Format Validation', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getFinanceSummary - Data Validation', () => {
    it('should accept valid response data', async () => {
      const mockResponse = {
        data: {
          totalPemasukan: 1000000,
          totalPengeluaran: 150000,
          totalSaldo: 850000,
        },
      }
      vi.mocked(api.get).mockResolvedValue(mockResponse)

      const result = await getFinanceSummary()
      expect(result).toEqual(mockResponse.data)
    })

    it('should reject response with missing numeric fields', async () => {
      const mockResponse = {
        data: {
          totalPemasukan: 1000000,
          // missing totalPengeluaran
          totalSaldo: 850000,
        },
      }
      vi.mocked(api.get).mockResolvedValue(mockResponse)

      await expect(getFinanceSummary()).rejects.toThrow(/Data format error/)
      await expect(getFinanceSummary()).rejects.toThrow(/totalPengeluaran/)
    })

    it('should reject response with NaN values', async () => {
      const mockResponse = {
        data: {
          totalPemasukan: NaN,
          totalPengeluaran: 150000,
          totalSaldo: 850000,
        },
      }
      vi.mocked(api.get).mockResolvedValue(mockResponse)

      await expect(getFinanceSummary()).rejects.toThrow(/Data format error/)
    })
  })

  describe('getRecentTransactions - Data Validation', () => {
    it('should accept valid response data', async () => {
      const mockResponse = {
        data: [
          {
            id: 'tx-1',
            type: 'pemasukan',
            title: 'Iuran Warga',
            amount: 50000,
            category: 'IURAN',
            date: '2024-01-01',
            kasAccountId: 'kas-1',
            tenantId: 'tenant-1',
            createdAt: '2024-01-01T00:00:00Z',
          },
        ],
      }
      vi.mocked(api.get).mockResolvedValue(mockResponse)

      const result = await getRecentTransactions()
      expect(result).toEqual(mockResponse.data)
    })

    it('should reject non-array response', async () => {
      const mockResponse = {
        data: { not: 'an array' },
      }
      vi.mocked(api.get).mockResolvedValue(mockResponse)

      await expect(getRecentTransactions()).rejects.toThrow(/Data format error/)
      await expect(getRecentTransactions()).rejects.toThrow(/must be an array/)
    })
  })
})
