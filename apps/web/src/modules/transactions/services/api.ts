import api from '@/plugins/axios.ts'

export const getTransactions = async (params?: any) => {
  return await api.get('/transactions', { params })
}

export const getTransactionStats = async () => {
  return await api.get('/transactions/stats')
}

export const getTransaction = async (id: string) => {
  return await api.get(`/transactions/${id}`)
}

export const createTransaction = async (data: any) => {
  return await api.post('/transactions', data)
}

export const updateTransaction = async (id: string, data: any) => {
  return await api.put(`/transactions/${id}`, data)
}

export const deleteTransaction = async (id: string) => {
  return await api.delete(`/transactions/${id}`)
}

export const getKasAccounts = async () => {
  return await api.get('/kas-accounts')
}
