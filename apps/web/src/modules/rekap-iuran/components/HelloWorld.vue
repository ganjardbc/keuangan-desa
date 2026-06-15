<template>
  <div>
    <h1>Hello rekap-iuran Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRekapIuranStore } from '@/modules/rekap-iuran/stores';

const rekapIuranStore = useRekapIuranStore();
const message = ref(rekapIuranStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

