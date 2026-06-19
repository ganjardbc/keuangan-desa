import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import api from '@/lib/axios'

import {
  setAuth,
  removeAuth,
  getToken,
  getUser,
  getPermissions,
  getRole,
  getOutlet,
} from '@/helpers/auth.ts'

export interface User {
  id: string
  email: string
  name: string
  role: string
  permissions?: string[]
  tenant?: {
    id: string
    name: string
    code?: string
    address?: string
    waReceiptTemplate?: string
    pdfHeaderTemplate?: string
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(getToken() || null)

  const getFullUser = (): User | null => {
    const u = getUser()
    if (!u || Object.keys(u).length === 0) return null

    const permissions = getPermissions()
    const tenant = getOutlet()
    const roleObj = getRole()

    return {
      ...u,
      role: roleObj?.name ? roleObj.name.toUpperCase() : u.role,
      permissions: permissions.length > 0 ? permissions : undefined,
      tenant: Object.keys(tenant).length > 0 ? tenant : undefined,
    }
  }

  const user = ref<User | null>(getFullUser())
  const loading = ref(false)
  const error = ref<string | null>(null)
  const deviceType = ref<'mobile' | 'tablet' | 'web'>('web')

  const isAuthenticated = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role || 'WARGA')
  const isBendahara = computed(() => userRole.value === 'BENDAHARA')

  const userPermissions = computed(() => user.value?.permissions || [])

  const hasPermission = (permission: string) => {
    if (userRole.value === 'SUPER_ADMIN') {
      return true
    }
    return userPermissions.value.includes(permission)
  }

  // Auto sync user structure to modern and legacy localStorage keys
  watch(
    () => user.value,
    (newUser) => {
      if (newUser) {
        localStorage.setItem(
          'APP_USER',
          JSON.stringify({
            ...newUser,
            tenant: undefined,
            permissions: undefined,
          }),
        )
        if (newUser.tenant) {
          localStorage.setItem('APP_MERCHANT', JSON.stringify(newUser.tenant))
          localStorage.setItem(
            'APP_ACTIVE_OUTLET',
            JSON.stringify(newUser.tenant),
          )
        }
        if (newUser.permissions) {
          localStorage.setItem(
            'APP_ACTIVE_PERMISSIONS',
            JSON.stringify(newUser.permissions),
          )
        }
        localStorage.setItem('user', JSON.stringify(newUser))
      }
    },
    { deep: true },
  )

  // Auto sync token changes
  watch(
    () => token.value,
    (newToken) => {
      if (newToken) {
        localStorage.setItem('APP_TOKEN', newToken)
        localStorage.setItem('token', newToken)
      } else {
        localStorage.removeItem('APP_TOKEN')
        localStorage.removeItem('token')
      }
    },
  )

  async function login(email: string, pass: string) {
    loading.value = true
    error.value = null
    try {
      const response = await api.post('/auth/login', { email, pass })
      setAuth(response.data)
      token.value = response.data.access_token
      user.value = getFullUser()
      return true
    } catch (err: any) {
      error.value =
        err.response?.data?.message || 'Login gagal, periksa kredensial Anda.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function register(payload: {
    email: string
    pass: string
    name: string
    isNewTenant: boolean
    tenantCode?: string
    newTenantName?: string
    newTenantAddress?: string
  }) {
    loading.value = true
    error.value = null
    try {
      const response = await api.post('/auth/register', payload)
      setAuth(response.data)
      token.value = response.data.access_token
      user.value = getFullUser()
      return true
    } catch (err: any) {
      error.value =
        err.response?.data?.message ||
        'Registrasi gagal, mohon periksa kembali input Anda.'
      return false
    } finally {
      loading.value = false
    }
  }

  function logout() {
    token.value = null
    user.value = null
    removeAuth()
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    userRole,
    isBendahara,
    userPermissions,
    hasPermission,
    login,
    register,
    logout,
    deviceType,
  }
})
