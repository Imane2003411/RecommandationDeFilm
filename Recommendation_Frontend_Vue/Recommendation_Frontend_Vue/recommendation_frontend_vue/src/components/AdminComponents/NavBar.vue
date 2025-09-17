<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3">
    <a class="navbar-brand" href="#">🎬 AdminPanel</a>
    <button class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link" href="#">Tableau de bord</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Profil</a>
        </li>
        <li class="nav-item">
          <a class="nav-link text-danger" href="#" @click.prevent="logout">Déconnexion</a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
  const logout = () => {
    localStorage.removeItem('token');
    location.href = '/login';
  };
</script>
