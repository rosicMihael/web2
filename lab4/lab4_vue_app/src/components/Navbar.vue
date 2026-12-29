<script>
import { RouterLink } from "vue-router";
export default {
  name: "Navbar",
  components: {
    RouterLink,
  },
};
</script>

<template>
  <nav>
    <RouterLink to="/">
      <div class="logo">
        MOVI <span class="dot">.</span>
      </div>
    </RouterLink>
    <div class="statistics">
        <p>Total Movies: {{ totalMovies }}</p>
    </div>
    <div class="wrapper">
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
  color: #F4FAFF;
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
  padding: var(--section-gap);
  background-color: #4F646F;
  height: 100%;
}

nav a {
  text-decoration: none;
  color: var(--text-color);
}

.wrapper {
  display: flex;
  gap: var(--section-gap);
}

.statistics {
    margin-top: 20px;
    font-size: 1.2rem;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.statistics p {
    border: 1px solid #F4FAFF;
    padding: 10px;
    border-radius: 5px;
}
</style>
