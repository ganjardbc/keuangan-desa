import { defineStore } from 'pinia'
import { state } from '@/modules/profile/stores/state'
import { getters } from '@/modules/profile/stores/getters'
import { actions } from '@/modules/profile/stores/actions'

export const useProfileStore = defineStore('profile', {
  state,
  getters,
  actions,
})
