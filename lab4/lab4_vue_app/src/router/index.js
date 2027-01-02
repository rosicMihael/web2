import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import MoviesView from "@/views/MoviesView.vue";
import MovieDataView from "@/views/MovieDataView.vue";
import AddMovieView from "@/views/AddMovieView.vue";
import EditMovieView from "@/views/EditMovieView.vue";
import NotFound from "@/views/NotFound.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Home",
      component: HomeView,
    },
    {
      path: "/movies",
      name: "Movies",
      component: MoviesView,
    },
    {
      path: "/movies/new",
      name: "AddMovie",
      component: AddMovieView,
    },
    {
      path: "/movies/:id",
      name: "MovieData",
      component: MovieDataView,
    },
    {
      path: "/movies/:id/edit",
      name: "EditMovie",
      component: EditMovieView,
    },
    {
      path: "/:catchAll(.*)",
      name: "NotFound",
      component: NotFound,
    },
  ],
});

export default router;
