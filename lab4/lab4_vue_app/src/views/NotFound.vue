<script>
import { RouterLink } from "vue-router";
export default {
  name: "NotFound",
  components: {
    RouterLink,
  },
};
</script>

<template>
  <div class="not-found">
    <h1>404 - Page Not Found</h1>
    <p>Sorry, page {{ $route.params.catchAll }} does not exist.</p>
    <RouterLink to="/">Go back to Home</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 85%;
  position: absolute;
  top: 0;
  left: 15%;
  background-color: #4f646f;
  color: #dee7e7;
}

.not-found h1 {
  font-size: 4rem;
  margin-bottom: 20px;
}

.not-found p {
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.not-found a {
  color: #dee7e7;
  text-decoration: underline;
}
</style>
