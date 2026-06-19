import {
  getRoles,
  getPermissions,
  createRole,
  updateRolePermissions,
} from '../services/api'

export const actions = {
  async fetchData(this: any) {
    this.loading = true
    this.error = null
    try {
      const [rolesRes, permsRes] = await Promise.all([
        getRoles(),
        getPermissions(),
      ])
      this.roles = rolesRes.data
      this.permissions = permsRes.data
    } catch (err: any) {
      console.error('Gagal memuat data RBAC:', err)
      this.error = 'Gagal memuat data peran dan hak akses.'
    } finally {
      this.loading = false
    }
  },

  async addRole(this: any, payload: { name: string; description?: string }) {
    this.loading = true
    this.error = null
    try {
      const res = await createRole(payload)
      await this.fetchData()
      return res.data
    } catch (err: any) {
      console.error('Gagal membuat peran baru:', err)
      this.error = err.response?.data?.message || 'Gagal membuat peran baru.'
      throw err
    } finally {
      this.loading = false
    }
  },

  async saveRolePermissions(
    this: any,
    roleId: string,
    permissionIds: string[],
  ) {
    this.loading = true
    this.error = null
    try {
      await updateRolePermissions(roleId, permissionIds)
      await this.fetchData()
      return true
    } catch (err: any) {
      console.error('Gagal menyimpan RBAC:', err)
      this.error =
        err.response?.data?.message || 'Gagal menyimpan konfigurasi hak akses.'
      throw err
    } finally {
      this.loading = false
    }
  },
}
