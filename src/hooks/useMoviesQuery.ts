import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { searchMoviesAsync, setFilters } from '../app/moviesSlice';
import { useDebouncedValue } from './useDebouncedValue';
import type { MovieFilters } from '../types/omdb';

/**
 * Custom hook for movies search with URL sync, debounce, and cancellation
 */
export const useMoviesQuery = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { movies, totalResults, loading, error } = useAppSelector((state) => state.movies);

  const abortControllerRef = useRef<AbortController | null>(null);

  const query = searchParams.get('q') || 'movie';
  const page = parseInt(searchParams.get('page') || '1', 10);
  const type = searchParams.get('type') || 'movie';
  const year = searchParams.get('year') || '';
  const pageSize = parseInt(searchParams.get('pageSize') || '10', 10);

  const debouncedQuery = useDebouncedValue(query, 500);

  useEffect(() => {
    if (!debouncedQuery) return;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    const filters: MovieFilters = {
      query: debouncedQuery,
      page,
      type,
      year
    };

    dispatch(setFilters(filters));
    dispatch(searchMoviesAsync(filters));

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [debouncedQuery, page, type, year, dispatch]);

  const updateFilters = (updates: Partial<MovieFilters>) => {
    const newParams = new URLSearchParams(searchParams);

    if (updates.query !== undefined) {
      newParams.set('q', updates.query);
    }
    if (updates.page !== undefined) {
      newParams.set('page', updates.page.toString());
    }
    if (updates.type !== undefined) {
      newParams.set('type', updates.type);
    }
    if (updates.year !== undefined) {
      if (updates.year) {
        newParams.set('year', updates.year);
      } else {
        newParams.delete('year');
      }
    }

    if (updates.query !== undefined || updates.type !== undefined || updates.year !== undefined) {
      newParams.set('page', '1');
    }

    setSearchParams(newParams);
  };

  const paginatedMovies = movies.slice(0, pageSize);

  return {
    movies: paginatedMovies,
    allMovies: movies,
    totalResults,
    loading,
    error,
    currentFilters: { query, page, type, year },
    pageSize,
    updateFilters
  };
};
