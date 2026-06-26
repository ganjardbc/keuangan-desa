import { defineStore } from 'pinia'
import { state } from '@/modules/dashboard/stores/state'
import { getters } from '@/modules/dashboard/stores/getters'
import { actions } from '@/modules/dashboard/stores/actions'

export const useTemplateStore = defineStore('template', {
  state,
  getters,
  actions,
})
