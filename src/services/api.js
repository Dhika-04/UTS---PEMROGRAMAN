import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

export const api = axios.create({
  baseURL: BASE_URL,
});

export const fetchTrendingMovies = async () => {
  const response = await api.get(
    `/trending/movie/week?api_key=${API_KEY}`
  );

  return response.data.results;
};

export const searchMovies = async (query) => {
  const response = await api.get(
    `/search/movie?api_key=${API_KEY}&query=${query}`
  );

  return response.data.results;
};

export const fetchMoviesByGenre = async (genreId) => {
  const response = await api.get(
    `/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
  );

  return response.data.results;
};