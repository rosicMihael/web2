<script setup>
import { onMounted, ref } from "vue";
import MovieCard from "@/components/MovieCard.vue";
import MovieNavbar from "@/components/MovieNavbar.vue";
import { getMovies } from "@/services/mock_backend";

const movies = ref([]);
const movies_error = ref(null);

async function fetchMovies() {
  try {
    console.log("Fetching movies...");

    const movies_data = await getMovies();

    movies.value = movies_data;
    movies_error.value = null;
  } catch (error) {
    movies_error.value = error.message;
  }
}

onMounted(async () => {
  await fetchMovies();

  if (movies_error.value !== null) {
    console.log("Retrying fetching movies...");
    await fetchMovies();
  }
});
</script>

<template>
  <MovieNavbar />
  <section v-if="movies_error === null && movies.length > 0">
    <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
  </section>
  <p v-else-if="movies_error === null">Loading movies...</p>
  <p v-else-if="movies_error !== null">Error: {{ movies_error }}</p>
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
  background-color: #4F646F;
  box-shadow: inset 0px 0px 10px rgba(0, 0, 0, 0.5);
}
</style>
