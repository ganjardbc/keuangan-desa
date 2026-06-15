<template>
  <div>
    <h1>Hello kas Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useKasStore } from '@/modules/kas/stores';

const kasStore = useKasStore();
const message = ref(kasStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

