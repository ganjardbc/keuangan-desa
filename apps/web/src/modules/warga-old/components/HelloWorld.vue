<template>
  <div>
    <h1>Hello warga Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useWargaStore } from '@/modules/warga/stores';

const wargaStore = useWargaStore();
const message = ref(wargaStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

