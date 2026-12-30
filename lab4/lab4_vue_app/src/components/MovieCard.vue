<script>
export default {
  name: "MovieCard",
  props: {
    movie: Object,
  },
  methods: {
    handleMovieClick() {
      console.log("Movie card clicked:", this.movie.id);
    }
  }
};
</script>

<template>
  <div class="movie-card" @click="handleMovieClick()">
    <img :src="movie.image" :alt="movie.title" />
    <div class="movie-info">
      <h3>{{ movie.title }}</h3>
      <p>{{ movie.year }} | {{ movie.genre.join(", ") }}</p>
    </div>
  </div>
</template>

<style scoped>
.movie-card {
  border: 2px solid #535657;
  border-radius: 12px;
  width: 250px;
  height: 375px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
}

.movie-card:hover .movie-info {
  height: 100%;
}

.movie-card:hover .movie-info h3 {
  font-size: 1.4rem;
}

.movie-card:hover .movie-info p {
  font-size: 1.1rem;
}

.movie-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 5px;
}

.movie-info {
  background: linear-gradient(transparent, black);
  position: absolute;
  bottom: 0;
  left: 0;
  color: #dee7e7;
  height: 15%;
  padding: 0 10px 5px 10px;
  width: calc(100% - 20px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: start;
  transition: all 0.2s ease-in;
}

.movie-info h3 {
  margin: 0;
  font-size: 1.1rem;
  transition: all 0.1s ease-in;
}

.movie-info p {
  margin: 5px 0 0;
  font-size: 0.8rem;
  transition: all 0.1s ease-in;
}
</style>
