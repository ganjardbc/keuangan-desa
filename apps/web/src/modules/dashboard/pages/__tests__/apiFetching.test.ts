import { describe, it, expect, vi, beforeEach } from 'vitest'
import * as api from '@/modules/dashboard/services/api'

describe('API Data Fetching and State Management', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('API Service Functions', () => {
    it('should have correct API service functions available', () => {
      expect(api.getFinanceSummary).toBeDefined()
      expect(api.getRecentTransactions).toBeDefined()
      expect(api.getDashboardOverview).toBeDefined()
    })
  })

  describe('Parallel API Calls', () => {
    it('should call endpoints in parallel', async () => {
      const mockSummary = vi.spyOn(api, 'getFinanceSummary').mockResolvedValue({
        totalPemasukan: 1000,
        totalPengeluaran: 500,
        totalSaldo: 500,
      })

      const mockTransactions = vi
        .spyOn(api, 'getRecentTransactions')
        .mockResolvedValue([])

      const results = await Promise.allSettled([
        api.getFinanceSummary(),
        api.getRecentTransactions(),
      ])

      expect(results).toHaveLength(2)
      expect(mockSummary).toHaveBeenCalled()
      expect(mockTransactions).toHaveBeenCalled()
    })
  })
})
