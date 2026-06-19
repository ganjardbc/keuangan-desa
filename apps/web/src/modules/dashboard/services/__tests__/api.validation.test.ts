import { describe, it, expect, vi, beforeEach } from 'vitest'
import {
  getFinanceSummary,
  getRecentTransactions,
  getDashboardOverview,
} from '@/modules/dashboard/services/api'
import api from '@/plugins/axios'

// Mock the axios instance
vi.mock('@/plugins/axios', () => ({
  default: {
    get: vi.fn(),
  },
}))

describe('API Service Functionality', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getFinanceSummary', () => {
    it('should call /transactions/stats', async () => {
      const mockResponse = {
        data: { totalPemasukan: 100, totalPengeluaran: 50, totalSaldo: 50 },
      }
      vi.mocked(api.get).mockResolvedValue(mockResponse)

      const result = await getFinanceSummary()
      expect(api.get).toHaveBeenCalledWith('/transactions/stats')
      expect(result).toEqual(mockResponse.data)
    })
  })

  describe('getRecentTransactions', () => {
    it('should call /transactions', async () => {
      const mockResponse = { data: [] }
      vi.mocked(api.get).mockResolvedValue(mockResponse)

      const result = await getRecentTransactions()
      expect(api.get).toHaveBeenCalledWith('/transactions', {
        params: undefined,
      })
      expect(result).toEqual(mockResponse.data)
    })
  })

  describe('getDashboardOverview', () => {
    it('should call both stats and transactions endpoints', async () => {
      vi.mocked(api.get).mockImplementation((url: string) => {
        if (url === '/transactions/stats') {
          return Promise.resolve({
            data: { totalPemasukan: 100, totalPengeluaran: 50, totalSaldo: 50 },
          })
        }
        if (url === '/transactions') {
          return Promise.resolve({ data: [] })
        }
        return Promise.reject(new Error('Not found'))
      })

      const result = await getDashboardOverview()
      expect(api.get).toHaveBeenCalledWith('/transactions/stats')
      expect(api.get).toHaveBeenCalledWith('/transactions', {
        params: undefined,
      })
      expect(result.summary.totalSaldo).toBe(50)
    })
  })
})
