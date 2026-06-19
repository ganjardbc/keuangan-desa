import {
  getUsers,
  getRoles,
  getTenants,
  createUser,
  updateUser,
} from '../services/api'

export const actions = {
  async fetchData(this: any) {
    this.loading = true
    this.error = null
    try {
      const [usersRes, rolesRes, tenantsRes] = await Promise.all([
        getUsers(),
        getRoles(),
        getTenants(),
      ])
      this.users = usersRes.data
      this.roles = rolesRes.data
      this.tenants = tenantsRes.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat data.'
    } finally {
      this.loading = false
    }
  },

  async addUser(this: any, payload: any) {
    this.loading = true
    this.error = null
    try {
      await createUser(payload)
      await this.fetchData()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal menambah user.'
      return false
    } finally {
      this.loading = false
    }
  },

  async editUser(this: any, id: string, payload: any) {
    this.loading = true
    this.error = null
    try {
      await updateUser(id, payload)
      await this.fetchData()
      return true
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal mengubah user.'
      return false
    } finally {
      this.loading = false
    }
  },
}
