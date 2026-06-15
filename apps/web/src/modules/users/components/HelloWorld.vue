<template>
  <div>
    <h1>Hello users Feature!</h1>
    <p>{{ message }}</p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useUsersStore } from '@/modules/users/stores';

const usersStore = useUsersStore();
const message = ref(usersStore.message);
</script>

<style scoped>
h1 {
  color: red;
}
</style>

