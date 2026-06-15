<template>
  <div>
    <h1>Hello transactions Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useTransactionsStore } from '@/modules/transactions/stores';

const transactionsStore = useTransactionsStore();
const message = ref(transactionsStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

