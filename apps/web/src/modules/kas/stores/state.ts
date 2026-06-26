export interface KasAccount {
  id: string
  name: string
  accountNumber?: string
  balance: number
}

export function state() {
  return {
    kasAccounts: [] as KasAccount[],
    loading: false,
    error: null as string | null,
  }
}
