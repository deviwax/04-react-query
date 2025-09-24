import axios from "axios";
import type { Movie } from "../types/movie";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export interface MoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export const fetchMovies = async (query: string, page: number): Promise<MoviesResponse> => {
    const response = await axios.get<MoviesResponse>(`${BASE_URL}/search/movie`, {
        params: {
            api_key: API_KEY,
            query,
            page,
        },
        headers: {
            Authorization: `Bearer ${API_KEY}`,
        },
    });
    return response.data;
};
