<template>
  <div>
    <h1>Hello kuitansi Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useKuitansiStore } from '@/modules/kuitansi/stores';

const kuitansiStore = useKuitansiStore();
const message = ref(kuitansiStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

