import { movies } from "../store/mock_data.json";

// Simulate a backend API with a delay and random errors
// API consists of the following methods: GET /movies, GET /movies/:id, POST /movies, PUT /movies/:id, DELETE /movies/:id

async function getMovies(filters = {}) {
  // filter can be: movie title, genre, year, director and any combination of them
  // if no filters are provided, return all movies
  const response = await new Promise((resolve) => {
    setTimeout(() => {
      let result = [...movies];
      for (const key in filters) {
        const value = filters[key];
        if (key === "genre") {
          result = result.filter((movie) =>
            movie.genre.some((genre) =>
              genre.toLowerCase().includes(value.toLowerCase()),
            ),
          );
        } else if (key === "title" || key === "director") {
          result = result.filter((movie) =>
            movie[key].toLowerCase().includes(value.toLowerCase()),
          );
        } else {
          result = result.filter((movie) => movie[key] === value);
        }
      }
      resolve(result);
    }, 5000);
  });
  if (Math.random() < 0.2) {
    throw new Error("Failed to fetch movies.");
  }
  return response;
}

async function getMovieById(id) {
  const response = await new Promise((resolve) => {
    setTimeout(() => {
      resolve(movies.find((movie) => movie.id === id));
    }, 5000);
  });
  if (Math.random() < 0.2) {
    throw new Error("Failed to fetch a movie with id: " + id + ".");
  }
  return response;
}

async function postMovie(movie) {
  const last_id = movies.length > 0 ? Math.max(...movies.map((m) => m.id)) : 1;
  movie.id = last_id + 1;
  const response = await new Promise((resolve) => {
    setTimeout(() => {
      movies.push(movie);
      resolve(movie);
    }, 5000);
  });
  if (Math.random() < 0.2) {
    throw new Error("Failed to post a movie.");
  }
  return response;
}

async function putMovie(id, movie) {
  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) {
    throw new Error("Movie not found.");
  }
  const response = await new Promise((resolve) => {
    setTimeout(() => {
      movies[index] = {
        id: id,
        ...movie,
      };
      resolve(movie);
    }, 5000);
  });
  if (Math.random() < 0.2) {
    throw new Error("Failed to update a movie with id: " + id + ".");
  }
  return response;
}

async function deleteMovie(id) {
  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) {
    throw new Error("Movie not found.");
  }
  const response = await new Promise((resolve) => {
    setTimeout(() => {
      movies.splice(index, 1);
      resolve();
    }, 5000);
  });
  if (Math.random() < 0.2) {
    throw new Error("Failed to delete a movie with id: " + id + ".");
  }
  return response;
}

export { getMovies, getMovieById, postMovie, putMovie, deleteMovie };
