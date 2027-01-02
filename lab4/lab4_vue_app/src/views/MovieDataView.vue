<script>
import { useMovieStore } from "@/stores/movies.js";
import { mapActions } from "pinia";
export default {
  name: "MovieDataView",
  computed: {
    movie() {
      const movie_store = useMovieStore();
      const id = parseInt(this.$route.params.id);
      return movie_store.getMovieById(id);
    },
  },
  methods: {
    ...mapActions(useMovieStore, ["deleteMovie"]),
    async handleDelete() {
      if (!confirm(`Are you sure you want to delete "${this.movie.title}"?`)) {
        return;
      }
      await this.deleteMovie(this.movie.id);
      this.$router.push("/movies");
    },
  },
};
</script>

<template>
  <div v-if="movie" class="movie_data">
    <div class="movie_info">
      <h1>{{ movie.title }}</h1>
      <p class="movie_director">Directed by {{ movie.director }}</p>
      <div class="movie_year_rating">
        <p class="movie_year">{{ movie.year }}</p>
        <p class="movie_rating">Rating: {{ movie.rating }}/10</p>
      </div>
      <div class="movie_genre">
        <span v-for="(genre, index) in movie.genre" :key="index">{{
          genre
        }}</span>
      </div>
      <div class="action_buttons">
        <router-link to="/movies" class="back_button">Back to Movies</router-link>
        <router-link :to="`/movies/${movie.id}/edit`" class="edit_button"
          >Edit</router-link
        >
        <button @click="handleDelete" class="delete_button">Delete</button>
      </div>
    </div>
    <img :src="movie.image" :alt="movie.title" class="movie_image" />
  </div>
  <p class="movie_not_found" v-else>Movie not found.</p>
</template>

<style scoped>
.movie_data {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 100vh;
  width: 85%;
  position: absolute;
  top: 0;
  left: 15%;
}

.movie_image {
  height: 100%;
  width: auto;
  object-fit: cover;
}

.movie_info {
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: flex-start;
  padding-left: 20px;
  flex-grow: 1;
  height: 100%;
  background: linear-gradient(to top, rgba(0, 0, 0, 1), transparent);
}

.movie_info h1 {
  font-size: 5rem;
  margin-bottom: 0;
}

.movie_year_rating {
  display: flex;
  flex-direction: row;
  justify-content: start;
  align-items: flex-start;
  gap: 20px;
}

.movie_director {
  font-size: 3rem;
  margin-bottom: 0;
}

.movie_year,
.movie_rating {
  font-size: 1.5rem;
  margin-bottom: 0;
}

.movie_genre {
  display: flex;
  flex-direction: row;
  justify-content: start;
  align-items: flex-start;
  gap: 10px;
  margin-top: 10px;
}

.movie_not_found {
  font-size: 5rem;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 85%;
  position: absolute;
  top: 0;
  left: 15%;
}

.action_buttons {
  display: flex;
  flex-direction: row;
  justify-content: start;
  align-items: center;
  gap: 20px;
  margin-top: 20px;
}

.back_button,
.edit_button {
    text-decoration: none;
    color: #dee7e7;
}

.back_button:hover, .edit_button:hover {
    text-decoration: underline;
}

.delete_button {
    background-color: #7b0000;
    color: #dee7e7;
    border: none;
    padding: 5px 10px;
    border-radius: 5px;
    cursor: pointer;
}

.delete_button:hover {
    background-color: #bd0000;
}
</style>
