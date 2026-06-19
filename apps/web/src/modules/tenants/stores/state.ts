export interface Tenant {
  id: string
  name: string
  code: string
  address?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export function state() {
  return {
    tenants: [] as Tenant[],
    loading: false,
    error: null as string | null,
  }
}
