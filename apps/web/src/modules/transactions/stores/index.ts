import { defineStore } from 'pinia';
import { state } from './state';
import { getters } from './getters';
import { actions } from './actions';

export const useTransactionsStore = defineStore('transactions', {
  state,
  getters,
  actions
});
