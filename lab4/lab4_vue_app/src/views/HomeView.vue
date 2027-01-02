<script>
export default {
  name: 'Home'
}
</script>

<template>
  <div class="home">
    <h1>Welcome to the world of movies!</h1>
    <p>Discover your favorite movies and enjoy!!!</p>
    <p>DISCLAIMER: This is a demo application and uses mock data.</p>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 0;
  left: 15%;
  height: 100vh;
  width: 85%;
  background-color: #4F646F;
  color: #DEE7E7;
}

.home h1 {
  font-size: 4rem;
  margin-bottom: 20px;
}

.home p {
  font-size: 1.5rem;
  margin-bottom: 10px;
}
</style>