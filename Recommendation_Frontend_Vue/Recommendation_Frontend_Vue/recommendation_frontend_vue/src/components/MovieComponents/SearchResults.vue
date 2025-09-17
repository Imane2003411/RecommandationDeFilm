<template>
  <div class="search-results">
    <h2>Résultats pour "{{ $route.query.q }}"</h2>
    <div v-if="movies.length" class="movie-grid">
      <MovieCard v-for="movie in movies"
                 :key="movie.id"
                 :movie="movie" />
    </div>
    <div v-else>
      <p>Aucun résultat trouvé</p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import { useMovieStore } from '@/store/movies';
import MovieCard from '@/components/MovieCard.vue';

export default defineComponent({
  name: 'SearchResults',
  components: { MovieCard },
  setup() {
    const movieStore = useMovieStore();
    const movies = computed(() => movieStore.searchResults);

    return { movies };
  },
});
</script>
