<script>
import { useMovieStore } from "@/stores/movies";
import { mapActions, mapState } from "pinia";
import MovieForm from "@/components/MovieForm.vue";
export default {
  name: "AddMovieView",
  components: {
    MovieForm,
  },
  computed: {
    ...mapState(useMovieStore, ["loading", "movies_error"]),
  },
  methods: {
    ...mapActions(useMovieStore, ["addMovie"]),
    async handleAdd(movie_data) {
        const genres = movie_data.genre_input.split(',').map((g) => g.trim()).filter(Boolean);
        const movie = {
            ...movie_data,
            genre: genres,
        }
      await this.addMovie({
        ...movie,
      });
      if (this.movies_error !== null) {
        console.log("Error adding movie");
      } else {
        this.$router.push(`/movies`);
      }
    },
  },
};
</script>

<template>
  <div class="add_movie_page">
    <h1>Add Movie</h1>
    <MovieForm
      :loading="loading"
      :error="movies_error"
      @submit="handleAdd"
    />
  </div>
</template>

<style scoped>
.add_movie_page {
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

.add_movie_page h1 {
  color: #dee7e7;
  font-size: 3rem;
}
</style>
