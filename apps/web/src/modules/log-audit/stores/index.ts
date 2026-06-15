import { defineStore } from 'pinia';
import { state } from './state';
import { getters } from './getters';
import { actions } from './actions';

export const useLogAuditStore = defineStore('log-audit', {
  state,
  getters,
  actions
});
