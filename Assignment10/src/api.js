const API_KEY = "51dd5ac5";

export const searchMovies = async (query) => {
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`;

  const response = await fetch(url);
  return await response.json();
};

export const getMovieDetails = async (imdbID) => {
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`;

  const response = await fetch(url);
  return await response.json();
};