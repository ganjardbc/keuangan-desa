export interface Permission {
  id: string
  name: string
  description: string
  createdAt: string
}

export interface RolePermission {
  roleId: string
  permissionId: string
  permission: Permission
}

export interface Role {
  id: string
  name: string
  description: string | null
  rolePermissions: RolePermission[]
}

export function state() {
  return {
    roles: [] as Role[],
    permissions: [] as Permission[],
    loading: false,
    error: null as string | null,
  }
}
