import axios, { type AxiosResponse } from "axios";
import { type Movie } from "../types/movie";

interface TMDBResponse {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
}

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const token = import.meta.env.VITE_TMDB_TOKEN;

  const config = {
    params: {
      query: query,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response: AxiosResponse<TMDBResponse> = await axios.get(
    "https://api.themoviedb.org/3/search/movie",
    config,
  );

  return response.data.results;
};
