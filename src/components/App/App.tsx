import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import ReactPaginate from 'react-paginate';
import styles from './App.module.css';
import type { Movie, MoviesResponse } from '../../types/movie';
import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieModal from '../MovieModal/MovieModal';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const App = () => {
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const fetchMovies = async (): Promise<MoviesResponse> => {
    const response = await axios.get('https://api.themoviedb.org/3/search/movie', {
      params: {
        api_key: API_KEY,
        query,
        page,
      },
    });
    return response.data;
  };

  const { data, isLoading, error } = useQuery<MoviesResponse, Error>({
    queryKey: ['movies', query, page],
    queryFn: fetchMovies,
    enabled: query.trim().length > 0,
  });

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    setPage(1);
  };

  const handlePageChange = ({ selected }: { selected: number }) => {
    setPage(selected + 1);
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className={styles.container}>
      <SearchBar onSearch={handleSearch} />

{isLoading && <Loader />}

{!isLoading && error && (
  <ErrorMessage message={error?.message || 'Something went wrong'} />
)}

{!isLoading && !error && data && data.results.length === 0 && (
  <ErrorMessage message="No movies found for your request." />
)}

{!isLoading && !error && data && data.results.length > 0 && (
  <>
    <div className={styles.paginationTop}>
      {data.total_pages > 1 && (
        <ReactPaginate
          pageCount={data.total_pages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={handlePageChange}
          forcePage={page - 1}
          containerClassName={styles.pagination}
          activeClassName={styles.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
    </div>

    <MovieGrid movies={data.results} onSelect={handleSelectMovie} />
  </>
)}


      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default App;
