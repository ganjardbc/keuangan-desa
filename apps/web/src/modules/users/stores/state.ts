export interface User {
  id: string
  name: string
  email: string
  roleId: string
  role?: { id: string; name: string }
  tenantId: string
  tenant?: { id: string; name: string }
}

export interface Role {
  id: string
  name: string
  description?: string
}

export interface Tenant {
  id: string
  name: string
  code: string
  address?: string
  isActive: boolean
}

export function state() {
  return {
    users: [] as User[],
    roles: [] as Role[],
    tenants: [] as Tenant[],
    loading: false,
    error: null as string | null,
  }
}
