export interface AuditLogEntry {
  id: string
  action: string
  details: string
  ipAddress: string | null
  createdAt: string
  user: {
    id: string
    name: string
    email: string
    tenant?: {
      name: string
    }
  }
}

export function state() {
  return {
    logs: [] as AuditLogEntry[],
    total: 0,
    totalPages: 0,
    currentPage: 1,
    loading: false,
    actionTypes: [] as string[],
  }
}
