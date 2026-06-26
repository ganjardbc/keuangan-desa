export interface ProyekKegiatan {
  id: string
  name: string
  budgetLimit: number
  status: 'PERENCANAAN' | 'BERJALAN' | 'SELESAI'
  startDate?: string
  endDate?: string
  spent: number
  remaining: number
  transactions?: any[]
}

export function state() {
  return {
    projects: [] as ProyekKegiatan[],
    currentProject: null as ProyekKegiatan | null,
    loading: false,
    error: null as string | null,
  }
}
