import { defineStore } from 'pinia'
import { state } from '@/modules/notification/stores/state'
import { getters } from '@/modules/notification/stores/getters'
import { actions } from '@/modules/notification/stores/actions'

export const useNotificationStore = defineStore('notification', {
  state,
  getters,
  actions,
})
