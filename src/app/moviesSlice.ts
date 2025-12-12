import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { OmdbSearchResult, MovieFilters } from '../types/omdb';
import * as apiService from '../services/apiService';

interface MoviesState {
  movies: OmdbSearchResult[];
  totalResults: number;
  loading: boolean;
  error: string | null;
  currentFilters: MovieFilters;
}

const initialState: MoviesState = {
  movies: [],
  totalResults: 0,
  loading: false,
  error: null,
  currentFilters: {
    query: '',
    page: 1,
    type: 'movie',
    year: ''
  }
};

export const searchMoviesAsync = createAsyncThunk(
  'movies/search',
  async (filters: MovieFilters, { signal }) => {
    const response = await apiService.searchMovies(filters, signal);
    return {
      movies: response.Search || [],
      totalResults: parseInt(response.totalResults) || 0
    };
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<MovieFilters>>) => {
      state.currentFilters = { ...state.currentFilters, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
    resetMovies: (state) => {
      state.movies = [];
      state.totalResults = 0;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchMoviesAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchMoviesAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.movies = action.payload.movies;
        state.totalResults = action.payload.totalResults;
      })
      .addCase(searchMoviesAsync.rejected, (state, action) => {
        state.loading = false;
        if (action.error.name !== 'AbortError') {
          state.error = action.error.message || 'Failed to search movies';
        }
      });
  }
});

export const { setFilters, clearError, resetMovies } = moviesSlice.actions;
export default moviesSlice.reducer;
