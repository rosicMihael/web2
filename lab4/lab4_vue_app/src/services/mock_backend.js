import { movies } from "../stores/mock_data.json";

// Simulate a backend API with a delay and random errors
// API consists of the following methods: GET /movies, GET /movies/:id, POST /movies, PUT /movies/:id, DELETE /movies/:id

async function getMovies() {
  const timer = Math.floor(Math.random() * 2000) + 100;
  const response = await new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error("Failed to fetch movies."));
        return;
      }
      const result = [...movies];
      resolve(result);
    }, timer);
  });
  return response;
}

async function getMovieById(id) {
  const timer = Math.floor(Math.random() * 2000) + 100;
  const response = await new Promise((resolve) => {
    setTimeout(() => {
      resolve(movies.find((movie) => movie.id === id));
    }, timer);
  });
  if (Math.random() < 0.2) {
    throw new Error("Failed to fetch a movie with id: " + id + ".");
  }
  return response;
}

async function postMovie(movie) {
  const timer = Math.floor(Math.random() * 2000) + 100;
  const last_id = movies.length > 0 ? Math.max(...movies.map((m) => m.id)) : 1;
  const response = await new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error("Failed to add a new movie."));
        return;
      }
      const image_url = URL.createObjectURL(movie.image_file);
      const new_movie = {
        ...movie,
        id: last_id + 1,
        image: image_url,
      };
      delete new_movie.image_file;
      movies.push(new_movie);
      resolve(new_movie);
    }, timer);
  });
  return response;
}

async function putMovie(movie) {
  const timer = Math.floor(Math.random() * 2000) + 100;
  const index = movies.findIndex((m) => m.id === movie.id);
  if (index === -1) {
    throw new Error("Movie not found.");
  }
  const response = await new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(
          new Error("Failed to update a movie with id: " + movie.id + "."),
        );
        return;
      }
      const image_url = movie.image_file
        ? URL.createObjectURL(movie.image_file)
        : movies[index].image;
      const updated_movie = {
        ...movie,
        image: image_url,
      };
      delete updated_movie.image_file; // remove the image_file before saving
      movies[index] = updated_movie;
      resolve(updated_movie);
    }, timer);
  });
  return response;
}

async function deleteMovie(id) {
  const timer = Math.floor(Math.random() * 2000) + 100;
  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) {
    throw new Error("Movie not found.");
  }
  const response = await new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error("Failed to delete a movie with id: " + id + "."));
        return;
      }
      movies.splice(index, 1);
      resolve();
    }, timer);
  });
  return response;
}

export { getMovies, getMovieById, postMovie, putMovie, deleteMovie };
