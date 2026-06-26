import api from '@/plugins/axios.ts'

export const getListLogAudit = async (data: any, options: any = {}) => {
  return await api.get('/api/log-audit', { params: data, ...(options || {}) })
}

export const getDetailLogAudit = async (
  id: string | number,
  options: any = {},
) => {
  return await api.get(`/api/log-audit/${id}`, { ...(options || {}) })
}

export const postLogAudit = async (data: any, options: any = {}) => {
  return await api.post(`/api/log-audit`, data, { ...(options || {}) })
}

export const putLogAudit = async (
  id: string | number,
  data: any,
  options: any = {},
) => {
  return await api.put(`/api/log-audit/${id}`, data, { ...(options || {}) })
}
