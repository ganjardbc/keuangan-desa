import api from '@/plugins/axios.ts'

export const getTenants = async () => {
  return await api.get('/admin/tenants')
}

export const getTenant = async (id: string) => {
  return await api.get(`/admin/tenants/${id}`)
}

export const createTenant = async (data: any) => {
  return await api.post('/admin/tenants', data)
}

export const updateTenant = async (id: string, data: any) => {
  return await api.put(`/admin/tenants/${id}`, data)
}
