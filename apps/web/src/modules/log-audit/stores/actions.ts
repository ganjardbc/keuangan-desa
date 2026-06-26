import api from '@/plugins/axios.ts'

export const actions = {
  async fetchAuditLogs(
    this: any,
    params: {
      page?: number
      limit?: number
      action?: string
      userId?: string
      tenantId?: string
    } = {},
  ) {
    this.loading = true
    try {
      const query = new URLSearchParams()
      if (params.page) query.set('page', String(params.page))
      if (params.limit) query.set('limit', String(params.limit))
      if (params.action) query.set('action', params.action)
      if (params.userId) query.set('userId', params.userId)
      if (params.tenantId) query.set('tenantId', params.tenantId)

      const res = await api.get(`/audit-log?${query.toString()}`)
      this.logs = res.data.data
      this.total = res.data.total
      this.totalPages = res.data.totalPages
      this.currentPage = res.data.page
    } catch (err) {
      console.error('Gagal memuat log audit:', err)
    } finally {
      this.loading = false
    }
  },

  async fetchActionTypes(this: any, tenantId?: string) {
    try {
      const query = tenantId ? `?tenantId=${tenantId}` : ''
      const res = await api.get(`/audit-log/action-types${query}`)
      this.actionTypes = res.data
    } catch (err) {
      console.error('Gagal memuat action types:', err)
    }
  },
}
