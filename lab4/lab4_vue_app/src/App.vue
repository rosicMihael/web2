<script setup>
import { onMounted } from 'vue';
import Navbar from './components/Navbar.vue';
import { RouterView } from 'vue-router';
import { ref } from 'vue';
import { getMovies } from './services/mock_backend.js';

const movies = ref([]);

onMounted(() => {
  movies.value = promise.resolve(getMovies());
  const total_movies = movies.value.length;
});
</script>

<template>
  <aside>
    <Navbar :total-movies="total_movies" />
  </aside>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
aside {
  width: 200px;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
}
</style>