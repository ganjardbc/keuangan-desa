import api from '@/plugins/axios.ts'

export const actions = {
  async fetchProjects(this: any) {
    this.loading = true
    this.error = null
    try {
      const response = await api.get('/proyek-kegiatan')
      this.projects = response.data
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal memuat proyek kegiatan.'
    } finally {
      this.loading = false
    }
  },

  async fetchProjectById(this: any, id: string) {
    this.loading = true
    this.error = null
    try {
      const response = await api.get(`/proyek-kegiatan/${id}`)
      this.currentProject = response.data
      return response.data
    } catch (err: any) {
      this.error = err.response?.data?.message || 'Gagal memuat detail proyek.'
      return null
    } finally {
      this.loading = false
    }
  },

  async createProject(
    this: any,
    data: {
      name: string
      budgetLimit: number
      startDate?: string
      endDate?: string
    },
  ) {
    this.loading = true
    try {
      await api.post('/proyek-kegiatan', data)
      await this.fetchProjects()
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal membuat proyek kegiatan.'
      return false
    } finally {
      this.loading = false
    }
  },

  async updateProject(
    this: any,
    id: string,
    data: {
      name?: string
      budgetLimit?: number
      status?: string
      startDate?: string
      endDate?: string
    },
  ) {
    this.loading = true
    try {
      await api.put(`/proyek-kegiatan/${id}`, data)
      await this.fetchProjects()
      if (this.currentProject && this.currentProject.id === id) {
        await this.fetchProjectById(id)
      }
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal memperbarui proyek kegiatan.'
      return false
    } finally {
      this.loading = false
    }
  },

  async deleteProject(this: any, id: string) {
    this.loading = true
    try {
      await api.delete(`/proyek-kegiatan/${id}`)
      await this.fetchProjects()
      return true
    } catch (err: any) {
      this.error =
        err.response?.data?.message || 'Gagal menghapus proyek kegiatan.'
      return false
    } finally {
      this.loading = false
    }
  },
}
