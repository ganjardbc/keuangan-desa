export interface Warga {
  id: string
  name: string
  houseNumber: string
  phoneNumber?: string
  status: string
  isActive: boolean
  iuranBulanan?: any[]
}

export function state() {
  return {
    wargaList: [] as Warga[],
    loading: false,
    error: null as string | null,
    rekapList: [] as any[],
  }
}
