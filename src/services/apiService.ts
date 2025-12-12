import type { OmdbSearchResponse, OmdbMovieDetails, MovieFilters } from '../types/omdb';

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

/**
 * Search movies with filters and pagination
 * Supports AbortController for request cancellation (switch operator pattern)
 *
 * Note: OMDb API returns 10 results per page by default and this cannot be changed.
 * Client-side pageSize simulation is handled in the UI layer.
 */
export const searchMovies = async (
  filters: MovieFilters,
  signal?: AbortSignal
): Promise<OmdbSearchResponse> => {
  if (!OMDB_API_KEY) {
    throw new Error('OMDb API key is not configured. Please add VITE_OMDB_API_KEY to your .env file.');
  }

  const params = new URLSearchParams({
    apikey: OMDB_API_KEY,
    s: filters.query || 'movie',
    page: filters.page.toString(),
    type: filters.type || 'movie'
  });

  if (filters.year) {
    params.append('y', filters.year);
  }

  try {
    const response = await fetch(`${OMDB_BASE_URL}?${params.toString()}`, {
      signal
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: OmdbSearchResponse = await response.json();

    if (data.Response === 'False') {
      return {
        Search: [],
        totalResults: '0',
        Response: 'False',
        Error: data.Error || 'No results found'
      };
    }

    return data;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw error;
    }

    throw new Error(error.message || 'Failed to fetch movies');
  }
};

/**
 * Get detailed information about a specific movie
 */
export const getMovieDetails = async (
  imdbID: string,
  signal?: AbortSignal
): Promise<OmdbMovieDetails> => {
  if (!OMDB_API_KEY) {
    throw new Error('OMDb API key is not configured. Please add VITE_OMDB_API_KEY to your .env file.');
  }

  const params = new URLSearchParams({
    apikey: OMDB_API_KEY,
    i: imdbID,
    plot: 'full'
  });

  try {
    const response = await fetch(`${OMDB_BASE_URL}?${params.toString()}`, {
      signal
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: OmdbMovieDetails = await response.json();

    if (data.Response === 'False') {
      throw new Error(data.Error || 'Movie not found');
    }

    return data;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw error;
    }

    throw new Error(error.message || 'Failed to fetch movie details');
  }
};
