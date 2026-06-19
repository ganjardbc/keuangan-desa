import api from '@/plugins/axios.ts'

export const getRoles = async () => {
  return await api.get('/admin/roles')
}

export const createRole = async (data: {
  name: string
  description?: string
}) => {
  return await api.post('/admin/roles', data)
}

export const getPermissions = async () => {
  return await api.get('/admin/permissions')
}

export const updateRolePermissions = async (
  roleId: string,
  permissionIds: string[],
) => {
  return await api.put(`/admin/roles/${roleId}/permissions`, {
    permissionIds,
  })
}
