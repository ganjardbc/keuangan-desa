import api from '@/plugins/axios.ts'

export const getUsers = async () => {
  return await api.get('/admin/users')
}

export const getRoles = async () => {
  return await api.get('/admin/roles')
}

export const getTenants = async () => {
  return await api.get('/admin/tenants')
}

export const getUser = async (id: string) => {
  return await api.get(`/admin/users/${id}`)
}

export const createUser = async (data: any) => {
  return await api.post('/admin/users', data)
}

export const updateUser = async (id: string, data: any) => {
  return await api.put(`/admin/users/${id}`, data)
}
