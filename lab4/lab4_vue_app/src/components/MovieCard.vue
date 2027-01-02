<script>
import { RouterLink } from "vue-router";
export default {
  name: "MovieCard",
  props: {
    id: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    genre: {
      type: Array,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
  },
  methods: {
    handleMovieClick() {
      console.log("Movie card clicked:", this.id);
    }
  },
  components: {
    RouterLink: RouterLink,
  },
  computed: {
    movieLink() {
      return `/movies/${this.id}`;
    }
  }
};
</script>

<template>
  <RouterLink :to="movieLink" class="movie_card">
    <img :src="image" :alt="title" />
    <div class="movie_info">
      <h3>{{ title }}</h3>
      <p>{{ year }} | {{ genre.join(", ") }}</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.movie_card {
  border: 2px solid #535657;
  border-radius: 12px;
  width: 250px;
  height: 375px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
}

.movie_card:hover .movie-info {
  height: 100%;
}

.movie_card:hover .movie-info h3 {
  font-size: 1.4rem;
}

.movie_card:hover .movie-info p {
  font-size: 1.1rem;
}

.movie_card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 5px;
}

.movie_info {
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

.movie_info h3 {
  margin: 0;
  font-size: 1.1rem;
  transition: all 0.1s ease-in;
}

.movie_info p {
  margin: 5px 0 0;
  font-size: 0.8rem;
  transition: all 0.1s ease-in;
}
</style>
