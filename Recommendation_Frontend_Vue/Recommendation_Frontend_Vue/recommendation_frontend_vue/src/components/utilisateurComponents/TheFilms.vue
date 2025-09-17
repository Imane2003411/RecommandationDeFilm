<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue';
  import AuthModal from '@/components/AuthModal.vue';
  import RecommendedFilms from '@/components/MovieComponents/RecommendedFilms.vue';
  import TrendingNow from '@/components/MovieComponents/TrendingNow.vue';
  import PopularOnes from '@/components/MovieComponents/PopularOnes.vue';
  import TheNavBar from '@/components/TheNavBar.vue';
  import TheFooter from '@/components/theFooter.vue';
  import { Modal } from 'bootstrap'; //Assurez-vous d'importer Modal

  const scrolled = ref(false);
  const searchQuery = ref('');
  const isSearchFocused = ref(false);
  const currentUser = ref<{ /* définissez ici les propriétés de l'utilisateur */ } | null>(null);
  const heroVideo = ref<HTMLVideoElement | null>(null);

  const playVideo = () => {
    if (heroVideo.value) {
      heroVideo.value.play().catch(err => {
        console.warn("Échec lecture vidéo :", err);
      });
    }
  };

  const pauseVideo = () => {
    if (heroVideo.value) {
      heroVideo.value.pause();
    }
  };

  const handleScroll = () => {
    scrolled.value = window.scrollY > 50;
  };

  onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    fetchMovies();
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });

  const openAuthModal = () => {
    const modal = new Modal(document.getElementById('authModal')!);
    modal.show();
  };

  const handleAuthSuccess = (user: { /* définissez ici les propriétés de l'utilisateur */ }) => {
    currentUser.value = user;
  };

  const handleLogout = () => {
    currentUser.value = null;
  };

  interface Movie {
    id: number;
    title: string;
    rating?: number;
    poster_url: string;
    video_path?: string;
  }

  const recommendedMovies = ref<Movie[]>([]);

  const fetchMovies = async () => {
    try {
      const response = await fetch('http://localhost:5000/movies/');
      const data = await response.json();
      recommendedMovies.value = data.sort(() => 0.5 - Math.random());
    } catch (error) {
      console.error('Erreur lors du chargement des films :', error);
    }
  };

  const openModal = (movie: Movie) => {
    // Implémentez cette fonction selon vos besoins
    console.log('Open modal for:', movie);
  };
</script>

<template>
  <TheNavBar @search="handleNavbarSearch"
             @sign-out="handleSignOut" />
  <div class="min-vh-100 bg-dark">
    <!-- Hero Section -->
    <div class="hero-section position-relative bg-dark text-white">
      <div v-if="recommendedMovies.length > 0 && recommendedMovies[0].video_path"
           class="hero-video-wrapper"
           @mouseenter="playVideo"
           @mouseleave="pauseVideo">
        <video ref="heroVideo"
               :src="`http://localhost:5000/${recommendedMovies[0].video_path}`"
               loop

               playsinline
               class="w-100 h-auto object-fit-cover rounded shadow"></video>
        <div class="hero-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-end p-4"
             style="background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);">
          <h1 class="display-5">{{ recommendedMovies[0].title }}</h1>
          <p class="lead">Watch now!</p>
          <button class="btn btn-light mt-2 d-flex align-items-center gap-2 w-button-watch-now" @click="openModal(recommendedMovies[0])">
            <i class="bi bi-play-circle-fill fs-10"></i> Play Now
          </button>
        </div>
      </div>
      <div v-else class="p-5 text-center">Loading hero video...</div>
    </div>

    <!-- Movie Sections -->
    <div class="position-relative z-3">
      <!-- Trending Now -->
      <TrendingNow />

      <!-- Recommended for You -->
      <RecommendedFilms />

      <!-- Popular on Netflix -->
      <PopularOnes />

      <!-- Footer -->
      <footer class="netflix-footer">
        Powered by <span>GKM</span>
      </footer>
    </div>
  </div>

  <!-- Auth Modal -->
  <TheFooter/>
</template>

<style>
  .hero-section {
    height: 90vh;
    position: relative;
    overflow: hidden;
  }

    .hero-section::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 12rem;
      background: linear-gradient(180deg, transparent, rgba(20, 20, 20, 0.8), var(--netflix-black));
    }

  .movie-row {
    position: relative;
    z-index: 10;
    margin-bottom: 4rem;
    padding: 0 4%;
  }

  .movie-slider {
    display: flex;
    gap: 0.75rem;
    overflow-x: auto;
    padding: 1rem 0;
    scroll-snap-type: x mandatory;
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

    .movie-slider::-webkit-scrollbar {
      display: none;
    }

  .movie-card {
    position: relative;
    flex: 0 0 250px;
    height: 140px;
    border-radius: 0.25rem;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.2);
    scroll-snap-align: start;
  }

    .movie-card img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

  .movie-row:hover .movie-card {
    opacity: 0.3;
    transform: scale(0.98);
  }

  .movie-row .movie-card:hover {
    transform: scale(1.5);
    z-index: 50;
    opacity: 1;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
  }

    .movie-row .movie-card:hover ~ .movie-card {
      transform: translateX(50px);
    }

  .movie-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 1.5rem 1rem 1rem;
    background: linear-gradient(0deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.6) 50%, transparent 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .movie-card:hover .movie-info {
    opacity: 1;
  }

  .netflix-button {
    background-color: var(--netflix-red);
    color: white;
    padding: 0.5rem 1.25rem;
    border-radius: 0.25rem;
    font-weight: 500;
    border: none;
    transition: all 0.2s ease;
  }

    .netflix-button:hover {
      background-color: #f40612;
      transform: scale(1.05);
    }

  .movie-row-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #e5e5e5;
    margin-bottom: 1.25rem;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
  }

  .search-input {
    background-color: rgba(0, 0, 0, 0.75);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 0.5rem 1.25rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;
    width: 250px;
  }

    .search-input:focus {
      outline: none;
      border-color: white;
      width: 300px;
      background-color: rgba(0, 0, 0, 0.9);
    }

    .search-input::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }

  .hero-content {
    max-width: 50%;
  }

  .hero-title {
    font-size: 3.5rem;
    font-weight: 900;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    margin-bottom: 1.5rem;
  }
  .w-10{
      width: 10%;
  }
  .hero-description {
    font-size: 1.25rem;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
    margin-bottom: 2rem;
    opacity: 0.9;
  }

  .hero-buttons .btn {
    padding: 0.75rem 2rem;
    font-size: 1.1rem;
    font-weight: 600;
    margin-right: 1rem;
    transition: all 0.2s ease;
  }

    .hero-buttons .btn:hover {
      transform: scale(1.05);
    }

  .hero-buttons .btn-light {
    background-color: white;
    color: var(--netflix-black);
  }

  .hero-buttons .btn-secondary {
    background-color: rgba(109, 109, 110, 0.7);
    border: none;
  }

  .match-tag {
    display: inline-block;
    color: #46d369;
    font-weight: 600;
    margin-right: 0.5rem;
  }

  .quality-tag {
    display: inline-block;
    border: 1px solid rgba(255, 255, 255, 0.4);
    padding: 0.1rem 0.4rem;
    font-size: 0.8rem;
    border-radius: 3px;
  }

  .netflix-footer {
    background: linear-gradient(to top, var(--netflix-black) 80%, transparent);
    padding: 2rem 0;
    text-align: center;
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
    margin-top: 4rem;
  }

    .netflix-footer span {
      font-weight: 600;
      color: var(--netflix-red);
    }

  @media (max-width: 1320px) {
    .hero-content {
      max-width: 100%;
      padding: 0 1rem;
    }

    .hero-title {
      font-size: 2rem;
    }

    .hero-description {
      font-size: 1rem;
      overflow-y: auto;
      max-height: 2em;
      padding-right: 10px;
      scrollbar-width: none;
    }

      .hero-description::-webkit-scrollbar {
        display: none;
      }

    .movie-card {
      flex: 0 0 200px;
      height: 120px;
    }

    .search-input {
      width: 200px;
    }

      .search-input:focus {
        width: 220px;
      }
  }
  .w-button-watch-now {
    width: 150px;
  }
</style>
