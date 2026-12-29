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
  text-align: center;
  margin-top: 50px;
}
</style>
