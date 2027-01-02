import { defineStore } from "pinia";
import {
  getMovies,
  deleteMovie,
  postMovie,
  putMovie,
} from "@/services/mock_backend";

export const useMovieStore = defineStore("movies", {
  state: () => ({
    _movies: [],
    movies_error: null,
    loading: false,
  }),

  getters: {
    getAllMovies: (state) => {
      return (search_text = "") => {
        if (!search_text.trim()) {
          return state._movies;
        }
        const search = search_text.toLowerCase().trim();
        return state._movies.filter((movie) => {
          return (
            movie.title.toLowerCase().includes(search) ||
            movie.director.toLowerCase().includes(search) ||
            movie.genre.some((genre) => genre.toLowerCase().includes(search)) ||
            movie.year.toString().includes(search)
          );
        });
      };
    },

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

    async addMovie(movie) {
      this.loading = true;
      this.movies_error = null;
      try {
        console.log("Adding a new movie...");
        const new_movie = await postMovie(movie);
        this._movies.push(new_movie);
      } catch (error) {
        this.movies_error = error.message;
      } finally {
        this.loading = false;
      }
    },

    async deleteMovie(id) {
      this.loading = true;
      this.movies_error = null;
      try {
        console.log("Deleting a movie...");
        await deleteMovie(id);
        this._movies = this._movies.filter((movie) => movie.id !== id);
      } catch (error) {
        this.movies_error = error.message;
      } finally {
        this.loading = false;
      }
    },

    async updateMovie(movie) {
      this.loading = true;
      this.movies_error = null;
      try {
        console.log("Updating a movie...");
        const updated_movie = await putMovie(movie);
        this._movies = this._movies.map((m) =>
          m.id === movie.id ? updated_movie : m,
        );
      } catch (error) {
        this.movies_error = error.message;
      } finally {
        this.loading = false;
      }
    },
  },
});
