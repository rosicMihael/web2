import { defineStore } from "pinia";
import { getMovies } from "@/services/mock_backend";

export const useMovieStore = defineStore("movies", {
  state: () => ({
    _movies: [],
    movies_error: null,
    loading: false,
  }),

  getters: {
    getAllMovies: (state) => state._movies || [],

    getStatistics: (state) => {
      const movies = state._movies || [];
      const total_movies = movies.length;
      const all_genres = [
        ...new Set(movies.flatMap((movie) => movie.genre)),
      ].sort();
      return {
        total: total_movies,
        genres: all_genres,
      };
    },

    getMovieById: (state) => {
      return (id) => state._movies.find((movie) => movie.id === id);
    },
  },

  actions: {
    async refreshMovies() {
      if (this._movies.length === 0) {
        this.loading = true;
        this.movies_error = null;

        try {
          console.log("Fetching movies...");

          const movies_data = await getMovies();

          this._movies = movies_data;
        } catch (error) {
          this.movies_error = error.message;
        } finally {
          this.loading = false;
        }
      }
    },

    addMovie(movie) {
      this._movies.push(movie);
    },

    deleteMovie(id) {
      this._movies = this._movies.filter((movie) => movie.id !== id);
    },

    updateMovie(movie) {
      this._movies = this._movies.map((m) => (m.id === movie.id ? movie : m));
    },
  },
});
