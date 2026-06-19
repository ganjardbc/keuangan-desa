import {
  getTransactions,
  getTransactionStats,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getKasAccounts,
} from '../services/api'
import type { Transaction } from './state'

export const actions = {
  async fetchTransactions(this: any) {
    this.loading = true
    this.error = null
    try {
      const response = await getTransactions()
      this.transactions = response.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat transaksi.'
    } finally {
      this.loading = false
    }
  },

  async fetchStats(this: any) {
    try {
      const response = await getTransactionStats()
      this.stats = response.data
    } catch (err: any) {
      console.error('Gagal memuat statistik keuangan:', err)
    }
  },

  async fetchKasAccounts(this: any) {
    this.loading = true
    this.error = null
    try {
      const response = await getKasAccounts()
      this.kasAccounts = response.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat akun kas.'
    } finally {
      this.loading = false
    }
  },

  async addTransaction(this: any, tx: Omit<Transaction, 'id' | 'date'>) {
    this.loading = true
    this.error = null
    try {
      await createTransaction(tx)
      await this.fetchTransactions()
      await this.fetchStats()
      await this.fetchKasAccounts()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menyimpan transaksi.'
      return false
    } finally {
      this.loading = false
    }
  },

  async editTransaction(
    this: any,
    id: string,
    tx: Omit<Transaction, 'id' | 'date'>,
  ) {
    this.loading = true
    this.error = null
    try {
      await updateTransaction(id, tx)
      await this.fetchTransactions()
      await this.fetchStats()
      await this.fetchKasAccounts()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memperbarui transaksi.'
      return false
    } finally {
      this.loading = false
    }
  },

  async removeTransaction(this: any, id: string) {
    this.loading = true
    this.error = null
    try {
      await deleteTransaction(id)
      await this.fetchTransactions()
      await this.fetchStats()
      await this.fetchKasAccounts()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menghapus transaksi.'
      return false
    } finally {
      this.loading = false
    }
  },
}
