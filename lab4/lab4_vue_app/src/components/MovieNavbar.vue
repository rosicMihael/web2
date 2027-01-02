<script>
export default {
  name: "MovieNavbar",
  data() {
    return {
      search_text: "",
    };
  },
  methods: {
    handleSearch() {
      this.$emit("search", this.search_text);
    },
  },
};
</script>

<template>
  <nav class="movie_navbar">
      <input class="search_input" type="text" placeholder="Search movies..." v-model="search_text" @keyup.enter="handleSearch"/>
      <button class="search_button" @click="handleSearch"><svg viewBox="0 0 12 13"><g stroke-width="2" stroke="currentColor" fill="none"><path d="M11.29 11.71l-4-4"/><circle cx="5" cy="5" r="4"/></g></svg></button>
  </nav>
</template>

<style scoped>
.movie_navbar {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 6vh;
  width: 85%;
  background-color: #3d5059;
  position: fixed;
  top: 0;
  left: 15%;
  z-index: 1000;
  box-shadow: inset 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.search_input {
  width: 60%;
  padding: 5px;
  border-top-left-radius: 14px;
  border-bottom-left-radius: 14px;
  border: 2px solid #DEE7E7;
  border-right: none;
  outline: none;
  font: inherit;
  line-height: 1.2;
  background-color: #B7ADCF;
}

.search_input::placeholder {
  color: #4F646F;
  opacity: 1;
}

.search_button {
  padding: 2px 5px 2px 2px;
  border-top-right-radius: 14px;
  border-bottom-right-radius: 14px;
  border: 2px solid #DEE7E7;
  border-left: none;
  background-color: #B7ADCF;
  color: #4F646F;
  cursor: pointer;
  font: inherit;
  line-height: 1.2;
  display: flex;
  justify-content: center;
  align-items: center;
}

.search_button svg {
  width: 25px;
  height: 25px;
}
</style>
