<template>
  <div>
    <h1>Hello iuran Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useIuranStore } from '@/modules/iuran/stores';

const iuranStore = useIuranStore();
const message = ref(iuranStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

