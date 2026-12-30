<script>
import Navbar from "@/components/Navbar.vue";
import { RouterView } from "vue-router";
import { useMovieStore } from "@/stores/movies.js";
import { mapState, mapActions } from "pinia";

export default {
  name: "App",

  components: {
    Navbar,
    RouterView,
  },

  computed: {
    ...mapState(useMovieStore, ["getStatistics", "movies_error", "loading"]),
  },

  methods: {
    ...mapActions(useMovieStore, [
      "refreshMovies",
    ]),
  },

  async created() {
    await this.refreshMovies();

    let interval;

    if (this.movies_error !== null) {
      console.log("Retrying fetching movies...");
      interval = setInterval(async () => {
        await this.refreshMovies();
      }, 3000);
    } else if(interval !== undefined) {
      clearInterval(interval);
    }
  },
};
</script>

<template>
  <aside>
    <Navbar
      :total_movies="getStatistics.total"
      :all_genres="getStatistics.genres"
      :statistics_error="movies_error"
      :loading="loading"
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
