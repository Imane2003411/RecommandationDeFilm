<template>
  <div class="d-flex flex-column flex-shrink-0 p-3 bg-light" style="width: 250px; height: 100vh;">
    <a href="/" class="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none">
      <span class="fs-4">Menu Admin</span>
    </a>
    <hr />
    <ul class="nav nav-pills flex-column mb-auto">
      <li class="nav-item">
        <router-link to="/admin" class="nav-link active" aria-current="page">
          🏠 Dashboard
        </router-link>
      </li>
      <li>
        <router-link to="/admin/films" class="nav-link text-dark">
          🎞️ Films
        </router-link>
      </li>
      <li>
        <router-link to="/admin/genres" class="nav-link text-dark">
          🎭 Genres
        </router-link>
      </li>
      <li>
        <router-link to="/admin/categories" class="nav-link text-dark">
          🗂️ Catégories
        </router-link>
      </li>
      <li>
        <router-link to="/admin/actors" class="nav-link text-dark">
          👤 Acteurs
        </router-link>
      </li>
      <li>
        <router-link to="/admin/addmovie" class="nav-link text-dark">
          Add Movie
        </router-link>
      </li>
    </ul>
    <hr />
    <div class="dropdown">
      <a href="#" class="d-flex align-items-center text-decoration-none dropdown-toggle" data-bs-toggle="dropdown">
        <img src="https://via.placeholder.com/32" alt="admin" class="rounded-circle me-2" />
        <strong>Admin</strong>
      </a>
      <ul class="dropdown-menu text-small shadow">
        <li><a class="dropdown-item" href="#">Paramètres</a></li>
        <li><a class="dropdown-item" href="#">Profil</a></li>
        <li><hr class="dropdown-divider" /></li>
        <li><a class="dropdown-item text-danger" href="#" @click.prevent="logout">Déconnexion</a></li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
  const logout = () => {
    localStorage.removeItem('token');
    location.href = '/login';
  };
</script>

<style scoped>
  .router-link-active {
    background-color: #0d6efd;
    color: white !important;
  }
</style>
