<script setup>
import { onMounted, ref } from "vue";
import Navbar from "@/components/Navbar.vue";
import { RouterView } from "vue-router";
import { getStatistics } from "@/services/mock_backend.js";

const total_movies = ref(0);
const all_genres = ref([]);
const statistics_error = ref(null);

async function fetchStatistics() {
  try {
    console.log("Fetching statistics...");

    const stats = await getStatistics();

    total_movies.value = stats.total_movies;
    all_genres.value = stats.all_genres;
    statistics_error.value = null;
  } catch (error) {
    statistics_error.value = error.message;
  }
}

onMounted(async () => {
  await fetchStatistics();

  if (statistics_error.value !== null) {
    console.log("Retrying fetching statistics...");
    await fetchStatistics();
  }
});
</script>

<template>
  <aside>
    <Navbar
      :total_movies="total_movies"
      :all_genres="all_genres"
      :statistics_error="statistics_error"
    />
  </aside>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
aside {
  width: 15%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
}
main {
  width: 85%;
  position: absolute;
  top: 6%;
  left: 15%;
}
</style>
