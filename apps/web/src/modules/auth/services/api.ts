import api from '@/plugins/axios.ts'
import type {
  LoginPayload,
  RegisterPayload,
} from '@/modules/auth/services/types'

export const postLogin = (data: LoginPayload, options: any = {}) => {
  return api.post('/auth/login', data, { ...options })
}

export const postRegister = (data: RegisterPayload, options: any = {}) => {
  return api.post('/api/v1/auth/register', data, { ...options })
}
