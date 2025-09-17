<script setup lang="ts">
  import {onMounted} from "vue"
  import {useAuthStore } from "@/store/auth"
  onMounted(() => {
    const authStore = useAuthStore();
    if (authStore.token) {
      authStore.fetchUserProfile();
    }
  });
</script>

<template>
  <router-view />
</template>

<style scoped>

</style>
