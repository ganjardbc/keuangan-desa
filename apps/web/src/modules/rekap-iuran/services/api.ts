import api from '@/plugins/axios.ts'

export const getListRekapIuran = async (data: any, options: any = {}) => {
  return await api.get('/api/rekap-iuran', { params: data, ...(options || {}) })
}

export const getDetailRekapIuran = async (
  id: string | number,
  options: any = {},
) => {
  return await api.get(`/api/rekap-iuran/${id}`, { ...(options || {}) })
}

export const postRekapIuran = async (data: any, options: any = {}) => {
  return await api.post(`/api/rekap-iuran`, data, { ...(options || {}) })
}

export const putRekapIuran = async (
  id: string | number,
  data: any,
  options: any = {},
) => {
  return await api.put(`/api/rekap-iuran/${id}`, data, { ...(options || {}) })
}
