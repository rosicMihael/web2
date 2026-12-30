<script>
import MovieCard from "@/components/MovieCard.vue";
import MovieNavbar from "@/components/MovieNavbar.vue";
import { useMovieStore } from "@/stores/movies.js";
import { mapState, mapActions } from "pinia";

export default {
  name: "MoviesView",

  components: {
    MovieCard,
    MovieNavbar,
  },

  props: {

  },

  computed: {
    ...mapState(useMovieStore, ["_movies", "movies_error", "loading"]),
  },
};

</script>

<template>
  <MovieNavbar />
  <section v-if="movies_error === null && _movies.length > 0">
    <MovieCard v-for="movie in _movies" :key="movie.id" :movie="movie" />
  </section>
  <section class="loader" v-else-if="loading">Loading movies...</section>
  <section class="error" v-else-if="movies_error !== null">{{ movies_error }} Retrying...</section>
</template>

<style scoped>
section {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 250px));
  justify-content: center;
  align-content: start;
  gap: 10px;
  padding-top: 10px;
  padding-bottom: 10px;
  width: 100%;
  min-height: 100vh;
  background-color: #4F646F;
  box-shadow: inset 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.loader, .error {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.5rem;
  color: #DEE7E7;
  padding: 0;
  min-height: 94vh;
}

.error {
  color: #7b0000;
}
</style>
