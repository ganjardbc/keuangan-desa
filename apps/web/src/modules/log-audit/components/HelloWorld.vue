<template>
  <div>
    <h1>Hello log-audit Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useLogAuditStore } from '@/modules/log-audit/stores';

const logAuditStore = useLogAuditStore();
const message = ref(logAuditStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

