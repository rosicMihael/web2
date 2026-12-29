<script>
export default {
  name: "MovieNavbar",
};
</script>

<template>
  <nav class="movie-navbar">
    <input type="text" placeholder="Search movies..." />
    <button>Search</button>
  </nav>
</template>

<style scoped>
.movie-navbar {
  display: flex;
  justify-content: space-around;
  align-items: center;
  height: 6%;
  width: 100%;
  background-color: #3d5059;
  color: #fff;
  position: fixed;
  top: 0;
  z-index: 1000;
  box-shadow:
    inset 0px 0px 10px rgba(0, 0, 0, 0.5),
    0px 0px 10px rgba(0, 0, 0, 0.5);
}
</style>
