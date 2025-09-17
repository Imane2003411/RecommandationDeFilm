<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid">
      <!-- Logo -->
      <a class="navbar-brand" href="/">
        <img src="@/assets/img/logo.png" alt="Logo" width="120" height="50" class="d-inline-block align-text-top">
      </a>

      <!-- Bouton de toggler pour les écrans mobiles -->
      <button class="navbar-toggler" type="button" @click="toggleNavbar" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Contenu de la navbar -->
      <div class="collapse navbar-collapse" :class="{ show: isNavbarOpen }" id="navbarNav">
        <!-- Liens de navigation -->
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <a class="nav-link" :class="{ active: activeLink === 'home' }" href="/films" @click="setActiveLink('home')">Home</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" :class="{ active: activeLink === 'tv-shows' }" href="#" @click="setActiveLink('tv-shows')">TV Shows</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" :class="{ active: activeLink === 'movies' }" href="#" @click="setActiveLink('movies')">Movies</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" :class="{ active: activeLink === 'latest' }" href="#" @click="setActiveLink('latest')">Latest</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" :class="{ active: activeLink === 'my-list' }" href="#" @click="setActiveLink('my-list')">My List</a>
          </li>
        </ul>

        <!-- Section de recherche et utilisateur -->
        <div class="d-flex align-items-center gap-3">
          <!-- Barre de recherche avec bouton -->
          <div class="search-container position-relative">
            <form class="d-flex align-items-center" role="search" @submit.prevent="handleSearch">
              <input class="form-control me-2"
                     type="search"
                     v-model="searchQuery"
                     placeholder="Search movies..."
                     aria-label="Search"
                     @focus="isSearchFocused = true"
                     @blur="onSearchBlur">
              <button class="btn btn-outline-light" type="submit" aria-label="Search">
                <i class="bi bi-search"></i>
              </button>
            </form>

            <!-- Suggestions de recherche -->
            <div v-if="isSearchFocused && searchResults.length > 0"
                 class="search-results-dropdown position-absolute top-100 start-0 mt-1 w-100 bg-dark rounded shadow-lg">
              <div v-for="movie in searchResults"
                   :key="movie.id"
                   class="search-result-item p-2 border-bottom border-secondary"
                   @mousedown="navigateToMovie(movie.id)">
                <div class="d-flex align-items-center">
                  <img v-if="movie.poster_url"
                       :src="`http://localhost:5000/${movie.poster_url}`"
                       class="me-2"
                       width="30"
                       height="45"
                       style="object-fit: cover;">
                  <div>
                    <div class="text-white">{{ movie.title }}</div>
                    <small class="text-muted">{{ new Date(movie.release_date).getFullYear() }}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Menu utilisateur -->
          <div class="user-menu" @mouseenter="showMenu = true" @mouseleave="showMenu = false">
            <button class="btn btn-secondary p-0" type="button" aria-label="User menu">
              <i class="bi bi-person-circle fs-4"></i>
            </button>

            <div class="user-menu-options" v-if="showMenu">
              <ul>
                <li>
                  <a href="#" @click="navigateTo('profile')">
                    <i class="bi bi-person me-2"></i>Profile
                  </a>
                </li>
                <li>
                  <a href="#" @click="navigateTo('settings')">
                    <i class="bi bi-gear me-2"></i>Settings
                  </a>
                </li>
                <li><hr /></li>
                <li>
                  <a href="#" @click="handleSignOut">
                    <i class="bi bi-box-arrow-right me-2"></i>Sign Out
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
  import { ref, computed, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import { useAuthStore } from '@/store/auth';
  import { useMovieStore } from '@/store/movies';
  import type { Movie } from '@/types/movie';

  const router = useRouter();
  const authStore = useAuthStore();
  const movieStore = useMovieStore();

  // États de la navbar
  const isNavbarOpen = ref(false);
  const activeLink = ref('home');
  const searchQuery = ref('');
  const showMenu = ref(false);
  const isSearchFocused = ref(false);
  const lastSearchTimeout = ref<number | null>(null);

  // Accès aux résultats de recherche depuis le store
  const searchResults = computed(() => movieStore.searchResults);

  const toggleNavbar = () => {
    isNavbarOpen.value = !isNavbarOpen.value;
  };

  const setActiveLink = (link: string) => {
    activeLink.value = link;
    isNavbarOpen.value = false;
  };

  const onSearchBlur = () => {
    setTimeout(() => {
      isSearchFocused.value = false;
    }, 200);
  };

  const navigateToMovie = (id: number) => {
    router.push({ name: 'movie-detail', params: { id } });
    isSearchFocused.value = false;
    searchQuery.value = '';
  };

  const handleSearch = async () => {
    if (searchQuery.value.trim()) {
      try {
        await movieStore.searchMovies(searchQuery.value);
        router.push({
          name: 'search-results',
          query: { q: searchQuery.value }
        });
        isSearchFocused.value = false;
      } catch (error) {
        console.error('Search error:', error);
      }
    }
  };

  // Recherche en temps réel
  watch(searchQuery, (newQuery) => {
    if (lastSearchTimeout.value) {
      clearTimeout(lastSearchTimeout.value);
    }

    if (newQuery.trim() && isSearchFocused.value) {
      lastSearchTimeout.value = setTimeout(() => {
        movieStore.searchMovies(newQuery);
      }, 300);
    } else if (!newQuery.trim()) {
      movieStore.clearSearchResults();
    }
  });

  const handleSignOut = async () => {
    try {
      await authStore.logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const navigateTo = (page: string) => {
    router.push(`/${page}`);
  };
</script>

<style scoped>
  .navbar {
    padding: 1rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 1030;
  }

  .search-container {
    width: 250px;
  }

  .search-results-dropdown {
    max-height: 400px;
    overflow-y: auto;
    z-index: 1050;
  }

  .search-result-item {
    cursor: pointer;
    transition: background-color 0.2s;
  }

    .search-result-item:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }

  .user-menu {
    position: relative;
  }

  .user-menu-options {
    position: absolute;
    top: 100%;
    right: 0;
    background-color: white;
    border: 1px solid #ddd;
    border-radius: 5px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 1000;
  }

    .user-menu-options ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .user-menu-options li {
      padding: 0.5rem 1rem;
    }

      .user-menu-options li:hover {
        background-color: #f8f9fa;
      }

    .user-menu-options a {
      color: #333;
      text-decoration: none;
      display: flex;
      align-items: center;
    }

    .user-menu-options hr {
      margin: 0.5rem 0;
    }

  @media (max-width: 992px) {
    .search-container {
      width: 100%;
      margin-bottom: 1rem;
    }

    .user-menu {
      margin-left: auto;
    }
  }
</style>
