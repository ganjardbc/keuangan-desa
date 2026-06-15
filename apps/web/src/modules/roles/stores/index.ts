import { defineStore } from 'pinia';
import { state } from './state';
import { getters } from './getters';
import { actions } from './actions';

export const useRolesStore = defineStore('roles', {
  state,
  getters,
  actions
});
