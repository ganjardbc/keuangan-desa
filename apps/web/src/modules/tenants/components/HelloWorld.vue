<template>
  <div>
    <h1>Hello tenants Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useTenantsStore } from '@/modules/tenants/stores';

const tenantsStore = useTenantsStore();
const message = ref(tenantsStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

