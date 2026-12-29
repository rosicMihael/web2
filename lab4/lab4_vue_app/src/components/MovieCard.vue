<script>
export default {
  name: "MovieCard",
  props: {
    movie: Object,
  },
};
</script>

<template>
  <div class="movie-card">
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
  color: #DEE7E7;
  padding: 10px;
  width: calc(100% - 20px);
}

.movie-info h3 {
  margin: 0;
  padding-top: 10px;
  font-size: 1.1rem;
}

.movie-info p {
  margin: 5px 0 0;
  font-size: 0.8rem;
}
</style>
