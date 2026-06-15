<template>
  <div>
    <h1>Hello projek Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useProjekStore } from '@/modules/projek/stores';

const projekStore = useProjekStore();
const message = ref(projekStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

