import axios from "axios";
import type { MoviesResponse } from '../types/movie';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const fetchMovies = async (query: string, page: number = 1): Promise<MoviesResponse> => {
    const response = await axios.get('https://api.themoviedb.org/3/search/movie', {
        params: {
            api_key: API_KEY,
            query,
            page,
        },
    });
    return response.data;
}