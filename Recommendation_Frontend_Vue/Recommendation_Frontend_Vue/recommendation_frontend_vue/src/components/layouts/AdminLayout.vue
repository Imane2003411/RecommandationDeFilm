<template>
  <div>
    <AdminNavBar />
    <div class="d-flex">
      <AdminSideBar />
      <div class="flex-grow-1 p-4">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import AdminSideBar from '@/components/AdminComponents/Sidebar.vue';
  import AdminNavBar from '@/components/AdminComponents/Navbar.vue';
</script>
