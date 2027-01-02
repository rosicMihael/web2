<script>
import MovieCard from "@/components/MovieCard.vue";
import MovieNavbar from "@/components/MovieNavbar.vue";
import { useMovieStore } from "@/stores/movies.js";
import { mapState } from "pinia";

export default {
  name: "MoviesView",
  components: {
    MovieCard,
    MovieNavbar,
  },
  data() {
    return {
      search_text: "",
    };
  },
  computed: {
    ...mapState(useMovieStore, [
      "getAllMovies",
      "_movies",
      "movies_error",
      "loading",
    ]),
    filteredMovies() {
      const movie_store = useMovieStore();
      return movie_store.getAllMovies(this.search_text);
    },
  },
  methods: {
    handleSearch(search_text) {
      this.search_text = search_text;
    },
  },
};
</script>

<template>
  <MovieNavbar @search="handleSearch" />
  <section v-if="movies_error === null && _movies.length > 0">
    <MovieCard v-for="movie in filteredMovies" :key="movie.id" v-bind="movie" />
  </section>
  <section class="loader" v-else-if="loading">Loading movies...</section>
  <section class="error" v-else-if="movies_error !== null">
    {{ movies_error }} Retrying...
  </section>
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
  width: 85%;
  min-height: 100vh;
  background-color: #4f646f;
  box-shadow: inset 0px 0px 10px rgba(0, 0, 0, 0.5);
  position: absolute;
  top: 6%;
  left: 15%;
}

.loader,
.error {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.5rem;
  color: #dee7e7;
  padding: 0;
  min-height: 94vh;
}

.error {
  color: #7b0000;
}
</style>
