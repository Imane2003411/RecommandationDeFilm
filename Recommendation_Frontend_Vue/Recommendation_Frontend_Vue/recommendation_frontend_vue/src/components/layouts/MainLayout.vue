<script setup lang="ts">
  import TheNavBar from '@/components/TheNavBar.vue';
  import TheFooter from '@/components/theFooter.vue';
</script>

<template>
  <TheNavBar />
  <router-view />
  <TheFooter />
</template>

<style scoped>
</style>
