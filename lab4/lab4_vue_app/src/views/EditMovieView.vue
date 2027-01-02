<script>
import { useMovieStore } from "@/stores/movies";
import { mapActions, mapState } from "pinia";
import MovieForm from "@/components/MovieForm.vue";
export default {
  name: "EditMovieView",
  components: {
    MovieForm,
  },
  computed: {
    movie() {
      const movie_store = useMovieStore();
      const id = parseInt(this.$route.params.id);
      return movie_store.getMovieById(id);
    },
    ...mapState(useMovieStore, ["loading", "movies_error"]),
  },
  methods: {
    ...mapActions(useMovieStore, ["updateMovie"]),
    async handleUpdate(movie_data) {
      movie_data.id = this.movie.id;
      await this.updateMovie({
        ...movie_data,
      });
      if (this.movies_error !== null) {
        console.log("Error updating movie");
      } else {
        this.$router.push(`/movies/${this.movie.id}`);
      }
    },
  },
};
</script>

<template>
  <div class="edit_movie_page">
    <h1>Edit Movie</h1>
    <MovieForm
      v-if="movie"
      :movie="movie"
      :loading="loading"
      :error="movies_error"
      @submit="handleUpdate"
    />
    <p v-else>Movie not found.</p>
  </div>
</template>

<style scoped>
.edit_movie_page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 85%;
  position: absolute;
  top: 0;
  left: 15%;
  background-color: #4f646f;
}

.edit_movie_page h1 {
  color: #dee7e7;
  font-size: 3rem;
}
</style>
