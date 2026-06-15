import { defineStore } from 'pinia'
import { state } from '@/modules/settings/stores/state'
import { getters } from '@/modules/settings/stores/getters'
import { actions } from '@/modules/settings/stores/actions'

export const useSettingsStore = defineStore('settings', {
  state,
  getters,
  actions,
})
