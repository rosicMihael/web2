<script>
export default {
  name: "MovieForm",
  props: {
    movie: {
      type: Object,
      default: null,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    error: {
      type: String,
      default: null,
    },
  },
  emits: ["submit"],
  data() {
    return {
      form: {
        title: "",
        year: null,
        genre: [],
        director: "",
        rating: null,
        image: "",
      },
      image_file: null,
      genre_input: "",
    };
  },
  created() {
    if (this.movie) {
      this.form = {
        ...this.movie,
        genre: [...this.movie.genre],
      };
    }
    this.genre_input = this.form.genre.join(", ");
  },
  methods: {
    handleImageChange(event) {
      this.image_file = event.target.files[0] || null;
    },
    submitForm() {
      this.$emit("submit", { ...this.form, image_file: this.image_file, genre_input: this.genre_input });
    },
  },
};
</script>

<template>
  <form @submit.prevent="submitForm">
    <div class="form_group">
      <label for="title">Title:</label>
      <input type="text" id="title" v-model="form.title" required />
    </div>
    <div class="form_group">
      <label for="year">Year:</label>
      <input type="number" id="year" v-model.number="form.year" required />
    </div>
    <div class="form_group">
      <label for="genre">Genres (comma separated):</label>
      <input
        type="text"
        id="genre"
        placeholder="e.g. Action, Drama, Comedy"
        v-model="genre_input"
        required
      />
    </div>
    <div class="form_group">
      <label for="director">Director:</label>
      <input type="text" id="director" v-model="form.director" required />
    </div>
    <div class="form_group">
      <label for="rating">Rating:</label>
      <input
        type="number"
        id="rating"
        v-model.number="form.rating"
        min="0"
        max="10"
        step="0.1"
        required
      />
    </div>
    <div class="form_group">
      <label for="image">Image:</label>
      <input
        type="file"
        id="image"
        accept="image/*"
        @change="handleImageChange"
        :required="!movie"
      />
    </div>
    <p v-if="error" class="error">{{ error }}</p>
    <button class="submit_button" :disabled="loading" type="submit">{{ loading ? 'Submitting...' : 'Submit' }}</button>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.form_group {
  display: flex;
  flex-direction: column;
}

.form_group label {
  margin-bottom: 0.2rem;
  color: #dee7e7;
  font-size: 1.2rem;
}

.form_group input {
  padding: 0.5rem;
  border-radius: 5px;
  border: 2px solid #DEE7E7;
  background-color: #B7ADCF;
  color: #4F646F;
  font-size: 1rem;
}

.submit_button {
  align-self: center;
  cursor: pointer;
    padding: 0.5rem 1rem;
    font-size: 1.2rem;
    border-radius: 5px;
    border: 2px solid #DEE7E7;
    background-color: #B7ADCF;
    color: #4F646F;
}

.submit_button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.submit_button:hover:not(:disabled) {
  background-color: #A89FCF;
}
</style>
