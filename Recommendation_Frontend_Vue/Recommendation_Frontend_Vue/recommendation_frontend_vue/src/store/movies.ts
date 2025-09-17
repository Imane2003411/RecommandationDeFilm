import { defineStore } from 'pinia';
import { searchMovies, getAllMovies, getMovie } from '@/api/movies';
import type { Movie } from '@/types/types'; // À définir selon votre structure

interface MovieState {
  searchResults: Movie[];
  currentMovie: Movie | null;
  allMovies: Movie[];
}

export const useMovieStore = defineStore('movies', {
  state: (): MovieState => ({
    searchResults: [],
    currentMovie: null,
    allMovies: []
  }),

  actions: {
    async searchMovies(query: string, filters?: {
      genre?: string;
      director?: string;
      actor?: string;
    }) {
      try {
        const response = await searchMovies(query, filters);
        this.searchResults = response.data;
        return response.data;
      } catch (error) {
        console.error('Error searching movies:', error);
        throw error;
      }
    },

    async fetchAllMovies() {
      try {
        const response = await getAllMovies();
        this.allMovies = response.data;
        return response.data;
      } catch (error) {
        console.error('Error fetching movies:', error);
        throw error;
      }
    },

    async fetchMovie(id: number) {
      try {
        const response = await getMovie(id);
        this.currentMovie = response.data;
        return response.data;
      } catch (error) {
        console.error('Error fetching movie:', error);
        throw error;
      }
    },

    clearSearchResults() {
      this.searchResults = [];
    }
  },

  getters: {
    getMovieById: (state) => (id: number) => {
      return state.allMovies.find(movie => movie.id === id);
    },
    filteredMovies: (state) => (filterFn: (movie: Movie) => boolean) => {
      return state.allMovies.filter(filterFn);
    }
  }
});
