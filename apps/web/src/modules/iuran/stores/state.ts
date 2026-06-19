export interface JenisIuran {
  id: string
  name: string
  defaultAmount: number
  period: string
}

export function state() {
  return {
    jenisIuranList: [] as JenisIuran[],
    loading: false,
    error: null as string | null,
  }
}
