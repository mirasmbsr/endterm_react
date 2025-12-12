import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import * as favoritesService from '../services/favoritesService';

interface FavoritesState {
  favorites: string[];
  loading: boolean;
  error: string | null;
}

const initialState: FavoritesState = {
  favorites: [],
  loading: false,
  error: null
};

export const fetchFavoritesAsync = createAsyncThunk(
  'favorites/fetch',
  async () => {
    const favorites = await favoritesService.getFavorites();
    return favorites;
  }
);

export const addFavoriteAsync = createAsyncThunk(
  'favorites/add',
  async (imdbID: string) => {
    await favoritesService.addFavorite(imdbID);
    return imdbID;
  }
);

export const removeFavoriteAsync = createAsyncThunk(
  'favorites/remove',
  async (imdbID: string) => {
    await favoritesService.removeFavorite(imdbID);
    return imdbID;
  }
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavoritesAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFavoritesAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.favorites = action.payload;
      })
      .addCase(fetchFavoritesAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch favorites';
      })
      .addCase(addFavoriteAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(addFavoriteAsync.fulfilled, (state, action) => {
        if (!state.favorites.includes(action.payload)) {
          state.favorites.push(action.payload);
        }
      })
      .addCase(addFavoriteAsync.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to add favorite';
      })
      .addCase(removeFavoriteAsync.pending, (state) => {
        state.error = null;
      })
      .addCase(removeFavoriteAsync.fulfilled, (state, action) => {
        state.favorites = state.favorites.filter(id => id !== action.payload);
      })
      .addCase(removeFavoriteAsync.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to remove favorite';
      });
  }
});

export const { clearError } = favoritesSlice.actions;
export default favoritesSlice.reducer;
