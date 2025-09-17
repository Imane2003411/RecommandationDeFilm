<script setup lang="ts">
  import { ref, onMounted, computed } from 'vue';
  import { useAuthStore } from '@/store/auth';

  interface Movie {
    id: number;
    title: string;
    release_year?: number;
    rating?: number;
    description?: string;
    poster_url: string;
    video_path?: string;
    avg_user_rating?: number;
    rating_count?: number;
    like_count?: number;
    review_count?: number;
    director?: string;
    genres?: string[];
    recommendation_score?: number;
  }

  interface Review {
    id: number;
    review_text: string;
    user_id: number;
    movie_id: number;
    timestamp: string;
    rating: number;
    user?: {
      id: number;
      username: string;
    };
  }

  interface User {
    id: number;
    username: string;
  }

  const auth = useAuthStore();
  const recommendedMovies = ref<Movie[]>([]);
  const showModal = ref(false);
  const selectedMovie = ref<Movie | null>(null);
  const loading = ref(true);
  const error = ref<string | null>(null);
  const reviews = ref<Review[]>([]);
  const reviewsLoading = ref(false);
  const showReviewForm = ref(false);
  const newReview = ref('');
  const selectedRating = ref(0);
  const editingReview = ref<Review | null>(null);
  const currentUser = ref<User | null>(null);
  const hasLiked = ref(false);
  const likeCount = ref(0);
  const successMessage = ref('');
  const errorMessage = ref('');

  // Fonction pour mélanger un tableau
const shuffleArray = (array: Movie[]): Movie[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

  const openModal = async (movie: Movie) => {
    selectedMovie.value = movie;
    showModal.value = true;
    await loadReviews(movie.id);
    await loadCurrentUser();
    if (auth.token) {
      try {
        const likeStatus = await fetch(`http://localhost:5000/likes/${movie.id}/status`, {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${auth.token}`,
          },
        });
        const statusData = await likeStatus.json();
        hasLiked.value = statusData.liked;
      } catch (error) {
        console.error('Erreur vérification like :', error);
      }
    }
    try {
      const countRes = await fetch(`http://localhost:5000/likes/${movie.id}/count`, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
      });
      const countData = await countRes.json();
      likeCount.value = countData.like_count;
    } catch (error) {
      console.error('Erreur chargement nombre de likes :', error);
    }
  };

  const closeModal = () => {
    showModal.value = false;
    selectedMovie.value = null;
    reviews.value = [];
    newReview.value = '';
    selectedRating.value = 0;
    editingReview.value = null;
    showReviewForm.value = false;
    successMessage.value = '';
    errorMessage.value = '';
  };

  const fetchRecommendedMovies = async () => {
    try {
      loading.value = true;
      error.value = null;

      // Récupérer les recommandations de l'utilisateur
      const recommendationsResponse = await fetch('http://localhost:5000/recommendations/?limit=10', {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
      });

      if (!recommendationsResponse.ok) {
        throw new Error(`Erreur HTTP: ${recommendationsResponse.status}`);
      }

      const recommendationsData = await recommendationsResponse.json();
      let movies = recommendationsData.recommendations || [];

      // Si le nombre de recommandations est insuffisant, compléter avec des films populaires
      if (movies.length < 10) {
        const popularResponse = await fetch('http://localhost:5000/recommendations/popular?limit=10', {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${auth.token}`,
          },
        });

        if (!popularResponse.ok) {
          throw new Error(`Erreur HTTP: ${popularResponse.status}`);
        }

        const popularData = await popularResponse.json();
        const popularMovies = popularData.popular_movies || [];

        // Ajouter les films populaires aux recommandations
        movies = shuffleArray([...movies, ...popularMovies.slice(0, 10 - movies.length)]);
      }

      recommendedMovies.value = movies;
    } catch (err) {
      console.error('Erreur lors du chargement des films recommandés :', err);
      error.value = err instanceof Error ? err.message : 'Erreur inconnue';
    } finally {
      loading.value = false;
    }
  };


  const loadCurrentUser = async () => {
    try {
      const response = await fetch('http://localhost:5000/auth/me', {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        currentUser.value = data.user || data;
      }
    } catch (err) {
      console.error("Erreur lors du chargement de l'utilisateur:", err);
    }
  };

  const loadReviews = async (movieId: number) => {
    try {
      reviewsLoading.value = true;
      const response = await fetch(`http://localhost:5000/reviews/${movieId}`, {
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        reviews.value = data.reviews || [];
      } else {
        reviews.value = [];
      }
    } catch (err) {
      console.error('Erreur lors du chargement des avis:', err);
      reviews.value = [];
    } finally {
      reviewsLoading.value = false;
    }
  };

  const toggleLike = async () => {
    if (!selectedMovie.value || !auth.token) return;
    const method = hasLiked.value ? 'DELETE' : 'POST';
    try {
      const response = await fetch(`http://localhost:5000/likes/${selectedMovie.value.id}`, {
        method,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
      });
      if (response.ok) {
        hasLiked.value = !hasLiked.value;
        likeCount.value += hasLiked.value ? 1 : -1;
      } else {
        const data = await response.json();
        errorMessage.value = data.message || 'Erreur lors du like';
      }
    } catch (error) {
      console.error('Erreur like:', error);
    }
  };

  const submitReview = async () => {
    if (!selectedMovie.value || !auth.token) return;
    successMessage.value = '';
    errorMessage.value = '';
    if (!newReview.value.trim()) {
      errorMessage.value = 'Le texte de l\'avis est requis';
      return;
    }
    if (selectedRating.value === 0) {
      errorMessage.value = 'Veuillez sélectionner une note';
      return;
    }
    const userReview = userReviewComputed.value;
    const url = userReview ? `http://localhost:5000/reviews/${selectedMovie.value.id}` : 'http://localhost:5000/reviews/';
    const method = userReview ? 'PUT' : 'POST';
    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({
          movie_id: selectedMovie.value.id,
          review_text: newReview.value.trim(),
          rating: selectedRating.value,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Erreur lors de l'envoi");
      }
      successMessage.value = method === 'POST' ? 'Avis ajouté avec succès !' : 'Avis mis à jour avec succès !';
      newReview.value = '';
      selectedRating.value = 0;
      showReviewForm.value = false;
      editingReview.value = null;
      await loadReviews(selectedMovie.value.id);
      if (selectedMovie.value) {
        await updateMovieStats(selectedMovie.value.id);
      }
    } catch (err) {
      console.error('Erreur submitReview:', err);
      errorMessage.value = err instanceof Error ? err.message : 'Erreur inconnue';
    }
  };

  const editReview = (review: Review) => {
    editingReview.value = review;
    newReview.value = review.review_text;
    selectedRating.value = review.rating;
    showReviewForm.value = true;
  };

  const deleteReview = async (movieId: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet avis ?')) return;
    try {
      const response = await fetch(`http://localhost:5000/reviews/${movieId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${auth.token}`,
        },
      });
      if (response.ok) {
        successMessage.value = 'Avis supprimé avec succès';
        await loadReviews(movieId);
        if (selectedMovie.value) {
          await updateMovieStats(selectedMovie.value.id);
        }
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Erreur lors de la suppression');
      }
    } catch (err) {
      console.error('Erreur:', err);
      errorMessage.value = err instanceof Error ? err.message : 'Erreur lors de la suppression de l\'avis';
    }
  };

  const cancelEditReview = () => {
    editingReview.value = null;
    newReview.value = '';
    selectedRating.value = 0;
    showReviewForm.value = false;
    successMessage.value = '';
    errorMessage.value = '';
  };

  const updateMovieStats = async (movieId: number) => {
    try {
      const response = await fetch(`http://localhost:5000/movies/${movieId}`, {
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      });
      if (response.ok) {
        const movieData = await response.json();
        if (selectedMovie.value) {
          selectedMovie.value.avg_user_rating = movieData.avg_user_rating;
          selectedMovie.value.rating_count = movieData.rating_count;
          selectedMovie.value.review_count = movieData.review_count;
        }
      }
    } catch (error) {
      console.error('Erreur mise à jour stats:', error);
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatRating = (rating: number | undefined): string => {
    return rating ? rating.toFixed(1) : 'N/A';
  };

  const formatYear = (year: number | undefined): string => {
    return year ? `(${year})` : '';
  };

  const canEditReview = (review: Review): boolean => {
    return currentUser.value?.id === review.user_id;
  };

  const userReviewComputed = computed(() => {
    return reviews.value.find((review) => review.user_id === currentUser.value?.id);
  });

  const startReview = () => {
    const existingReview = userReviewComputed.value;
    if (existingReview) {
      editReview(existingReview);
    } else {
      showReviewForm.value = true;
      newReview.value = '';
      selectedRating.value = 0;
    }
  };

  onMounted(() => {
    fetchRecommendedMovies();
  });
</script>

<template>
  <div class="movie-row">
    <h2 class="movie-row-title">Recommandations pour vous</h2>
    <!-- Loading state -->
    <div v-if="loading" class="text-center py-4">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
    </div>
    <!-- Error state -->
    <div v-else-if="error" class="alert alert-danger" role="alert">
      <strong>Erreur:</strong> {{ error }}
      <button @click="fetchRecommendedMovies" class="btn btn-sm btn-outline-danger ms-2">
        Réessayer
      </button>
    </div>
    <!-- Movies list -->
    <div v-else class="movie-slider d-flex flex-wrap gap-3">
      <div v-for="movie in recommendedMovies"
           :key="movie.id"
           class="movie-card position-relative"
           style="width: 200px; height: 300px; overflow: hidden; cursor: pointer;"
           @click="openModal(movie)">
        <img v-if="movie.poster_url"
             :src="`http://localhost:5000/${movie.poster_url}`"
             :alt="`Affiche de ${movie.title}`"
             class="w-100 h-100 rounded shadow-sm"
             style="object-fit: cover;" />
        <div v-else class="w-100 h-100 d-flex align-items-center justify-content-center bg-secondary rounded">
          <i class="fas fa-film fa-3x text-muted"></i>
        </div>
        <div class="position-absolute bottom-0 start-0 w-100 px-2 py-2" style="background: linear-gradient(transparent, rgba(0, 0, 0, 0.8)); color: white;">
          <div class="fw-bold text-truncate" style="font-size: 0.9rem;">
            {{ movie.title }} {{ formatYear(movie.release_year) }}
          </div>
          <div class="d-flex justify-content-between align-items-center mt-1" style="font-size: 0.75rem;">
            <span v-if="movie.avg_user_rating" class="text-warning">
              ⭐ {{ formatRating(movie.avg_user_rating) }}
              <small class="text-muted">({{ movie.rating_count }})</small>
            </span>
            <div class="d-flex gap-2">
              <span v-if="movie.like_count" class="text-danger">
                ❤️ {{ movie.like_count }}
              </span>
              <span v-if="movie.review_count" class="text-info">
                💬 {{ movie.review_count }}
              </span>
            </div>
          </div>
        </div>
        <div v-if="movie.genres && movie.genres.length > 0" class="position-absolute top-0 start-0 m-2">
          <span class="badge bg-primary" style="font-size: 0.7rem;">
            {{ movie.genres[0] }}
          </span>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal avec système de reviews -->
  <div v-if="showModal && selectedMovie"
       class="modal fade show d-block"
       tabindex="-1"
       style="background-color: rgba(0,0,0,0.8); z-index: 1050;"
       @click.self="closeModal">
    <div class="modal-dialog modal-xl modal-dialog-centered">
      <div class="modal-content bg-dark text-white">
        <div class="modal-header border-bottom border-secondary">
          <h5 class="modal-title">{{ selectedMovie.title }}</h5>
          <button type="button" class="btn-close btn-close-white" @click="closeModal"></button>
        </div>
        <div class="modal-body p-0">
          <!-- Messages de succès/erreur -->
          <div v-if="successMessage" class="alert alert-success m-3" role="alert">
            {{ successMessage }}
          </div>
          <div v-if="errorMessage" class="alert alert-danger m-3" role="alert">
            {{ errorMessage }}
          </div>
          <!-- Vidéo -->
          <div v-if="selectedMovie.video_path" class="ratio ratio-16x9">
            <video :src="`http://localhost:5000/${selectedMovie.video_path}`" controls class="w-100">
              Votre navigateur ne supporte pas la lecture vidéo.
            </video>
          </div>
          <!-- Contenu principal -->
          <div class="p-4">
            <div class="row">
              <!-- Informations du film -->
              <div class="col-md-8">
                <h3 class="mb-3">
                  {{ selectedMovie.title }}
                  <small v-if="selectedMovie.release_year" class="text-muted">
                    ({{ selectedMovie.release_year }})
                  </small>
                </h3>
                <p v-if="selectedMovie.description" class="mb-3">
                  {{ selectedMovie.description }}
                </p>
                <div v-if="selectedMovie.director" class="mb-2">
                  <strong>Réalisateur:</strong> {{ selectedMovie.director }}
                </div>
                <div v-if="selectedMovie.genres && selectedMovie.genres.length" class="mb-3">
                  <strong>Genres:</strong>
                  <span v-for="genre in selectedMovie.genres" :key="genre" class="badge bg-secondary ms-1">
                    {{ genre }}
                  </span>
                </div>
              </div>
              <!-- Statistiques -->
              <div class="col-md-4">
                <div class="card bg-secondary">
                  <div class="card-body">
                    <h6 class="card-title">Statistiques</h6>
                    <div v-if="selectedMovie.avg_user_rating" class="mb-2">
                      <strong>Note moyenne:</strong>
                      ⭐ {{ formatRating(selectedMovie.avg_user_rating) }}/5
                      <br>
                      <small class="text-muted">
                        ({{ selectedMovie.rating_count }} avis)
                      </small>
                    </div>
                    <div class="mb-2">
                      <button class="btn btn-outline-light" @click="toggleLike">
                        {{ hasLiked ? '💔 Retirer le like' : '❤️ Liker ce film' }} ({{ likeCount }})
                      </button>
                    </div>
                    <div v-if="selectedMovie.review_count">
                      <strong>Commentaires:</strong> 💬 {{ selectedMovie.review_count }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Section des avis -->
            <div class="mt-4">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h5>Avis des utilisateurs</h5>
                <button v-if="!showReviewForm && auth.token" @click="startReview" class="btn btn-primary btn-sm">
                  <i class="fas fa-plus me-2"></i>
                  {{ userReviewComputed ? 'Modifier mon avis' : 'Ajouter un avis' }}
                </button>
              </div>
              <!-- Formulaire d'ajout/modification d'avis -->
              <div v-if="showReviewForm" class="card bg-secondary mb-3">
                <div class="card-body">
                  <h6 class="card-title">
                    {{ editingReview ? 'Modifier votre avis' : 'Ajouter un avis' }}
                  </h6>
                  <div class="mb-3">
                    <textarea v-model="newReview"
                              class="form-control bg-dark text-white border-secondary"
                              rows="4"
                              placeholder="Partagez votre opinion sur ce film..."
                              maxlength="1000"></textarea>
                    <div class="form-text">
                      {{ newReview.length }}/1000 caractères
                    </div>
                  </div>
                  <div class="mb-3">
                    <label>Votre note :</label>
                    <div class="d-flex gap-1">
                      <span v-for="star in 5"
                            :key="star"
                            class="star"
                            :class="{ 'text-warning': selectedRating >= star, 'text-secondary': selectedRating < star }"
                            style="font-size: 1.5rem; cursor: pointer;"
                            @click="selectedRating = star">
                        ★
                      </span>
                    </div>
                  </div>
                  <div class="d-flex gap-2">
                    <button @click="submitReview"
                            :disabled="!newReview.trim() || selectedRating === 0"
                            class="btn btn-success btn-sm">
                      <i class="fas fa-save me-2"></i>
                      {{ editingReview ? 'Modifier' : 'Publier' }}
                    </button>
                    <button @click="cancelEditReview" class="btn btn-secondary btn-sm">
                      <i class="fas fa-times me-2"></i>Annuler
                    </button>
                  </div>
                </div>
              </div>
              <!-- Liste des avis -->
              <div v-if="reviewsLoading" class="text-center py-3">
                <div class="spinner-border spinner-border-sm" role="status">
                  <span class="visually-hidden">Chargement des avis...</span>
                </div>
              </div>
              <div v-else-if="reviews.length === 0" class="text-center py-4 text-muted">
                <i class="fas fa-comments fa-2x mb-2"></i>
                <p>Aucun avis pour ce film. Soyez le premier à donner votre opinion !</p>
              </div>
              <div v-else class="reviews-container" style="max-height: 400px; overflow-y: auto;">
                <div v-for="review in reviews" :key="review.id" class="card bg-secondary mb-3">
                  <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h6 class="card-title mb-1">
                          {{ '#id utilisateur: ' + (review.user_id || 'Utilisateur') }}
                        </h6>
                        <small class="text-muted">
                          {{ formatDate(review.timestamp) }}
                        </small>
                      </div>
                      <!-- Actions pour l'utilisateur propriétaire -->
                      <div v-if="canEditReview(review)" class="dropdown">
                        <button class="btn btn-sm btn-outline-secondary dropdown-toggle"
                                type="button"
                                :id="`review-${review.id}`"
                                data-bs-toggle="dropdown">
                          <i class="fas fa-ellipsis-v"></i>
                        </button>
                        <ul class="dropdown-menu dropdown-menu-dark">
                          <li>
                            <a class="dropdown-item" href="#" @click.prevent="editReview(review)">
                              <i class="fas fa-edit me-2"></i>Modifier
                            </a>
                          </li>
                          <li>
                            <a class="dropdown-item text-danger" href="#" @click.prevent="deleteReview(selectedMovie.id)">
                              <i class="fas fa-trash me-2"></i>Supprimer
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div class="mb-2">
                      <span v-for="i in 5"
                            :key="i"
                            class="me-1"
                            :class="{ 'text-warning': Math.round(review.rating) >= i, 'text-secondary': Math.round(review.rating) < i }">
                        ★
                      </span>
                    </div>
                    <p class="card-text">{{ review.review_text }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .movie-card {
    transition: transform 0.2s ease-in-out;
  }

    .movie-card:hover {
      transform: scale(1.05);
      z-index: 10;
    }

  .movie-slider {
    overflow-x: auto;
    padding-bottom: 10px;
  }

    .movie-slider::-webkit-scrollbar {
      height: 8px;
    }

    .movie-slider::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 4px;
    }

    .movie-slider::-webkit-scrollbar-thumb {
      background: #888;
      border-radius: 4px;
    }

      .movie-slider::-webkit-scrollbar-thumb:hover {
        background: #555;
      }

  .modal-xl {
    max-width: 95vw;
  }

  .reviews-container::-webkit-scrollbar {
    width: 6px;
  }

  .reviews-container::-webkit-scrollbar-track {
    background: #2d3748;
    border-radius: 3px;
  }

  .reviews-container::-webkit-scrollbar-thumb {
    background: #4a5568;
    border-radius: 3px;
  }

    .reviews-container::-webkit-scrollbar-thumb:hover {
      background: #718096;
    }

  @media (max-width: 768px) {
    .movie-card {
      width: 150px !important;
      height: 225px !important;
    }

    .modal-xl {
      max-width: 95vw;
    }
  }

  .star {
    transition: color 0.2s;
  }
</style>
