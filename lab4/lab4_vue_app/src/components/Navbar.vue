<script>
import { RouterLink } from "vue-router";
import Spacer from "./Spacer.vue";
export default {
  name: "Navbar",
  components: {
    RouterLink,
    Spacer,
  },
  props: {
    total_movies: {
      type: Number,
      required: true,
    },
    all_genres: {
      type: Array,
      required: true,
    },
    statistics_error: {
      type: String,
      required: false,
      default: null,
    },
    loading: {
      type: Boolean,
      required: true,
    },
  },
};
</script>

<template>
  <nav>
    <RouterLink to="/">
      <div class="logo">MOVI <span class="dot">.</span></div>
    </RouterLink>
    <Spacer />
    <div class="statistics" v-if="total_movies !== null && all_genres.length > 0">
      <p>Total Movies: {{ total_movies }}</p>
      <div class="genres">
        <p>All Genres:</p>
        <div class="genre-container">
          <div class="genre-track">
            <span
              v-for="(genre, index) in [...all_genres, ...all_genres]"
              :key="index"
              class="genre"
            >
              {{ genre }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <p class="loader" v-else-if="loading">Loading statistics...</p>
    <p class="error" v-else>{{ statistics_error }} Retrying...</p>
    <Spacer />
    <div class="wrapper">
      <RouterLink to="/movies">Movies</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  color: #f4faff;
  margin-top: 15px;
  font-size: 2rem;
}

.dot {
  color: black;
}

nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  background-color: #657984;
  height: 100%;
  gap: 10px;
}

nav a {
  text-decoration: none;
  color: var(--text-color);
}

.wrapper {
  display: flex;
  gap: 10px;
}

.statistics {
  margin-top: 20px;
  font-size: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 90%;
}

.statistics p,
.genres {
  border: 1px solid #f4faff;
  padding: 10px;
  border-radius: 5px;
  margin: 0;
  text-align: center;
  color: #dee7e7;
}

.genres p {
  border: none;
}

.genre-container {
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
}

.genre-track {
  display: flex;
  width: max-content;
  animation: scroll_genres 16s linear infinite;
}

.genre {
  flex-shrink: 0;
  padding: 5px 15px;
  margin-right: 5px;
}

@keyframes scroll_genres {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.loader, .error {
  color: #dee7e7;
  font-size: 1.2rem;
  text-align: center;
}

.error {
  color: #7b0000;
}
</style>
