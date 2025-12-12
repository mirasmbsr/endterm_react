import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addFavoriteAsync, removeFavoriteAsync, fetchFavoritesAsync } from '../app/favoritesSlice';

/**
 * Custom hook for favorites management
 */
export const useFavorites = () => {
  const dispatch = useAppDispatch();
  const { favorites, loading, error } = useAppSelector((state) => state.favorites);

  const isFavorite = useCallback(
    (imdbID: string): boolean => {
      return favorites.includes(imdbID);
    },
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (imdbID: string) => {
      if (isFavorite(imdbID)) {
        await dispatch(removeFavoriteAsync(imdbID));
      } else {
        await dispatch(addFavoriteAsync(imdbID));
      }
    },
    [dispatch, isFavorite]
  );

  const addFavorite = useCallback(
    async (imdbID: string) => {
      await dispatch(addFavoriteAsync(imdbID));
    },
    [dispatch]
  );

  const removeFavorite = useCallback(
    async (imdbID: string) => {
      await dispatch(removeFavoriteAsync(imdbID));
    },
    [dispatch]
  );

  const refreshFavorites = useCallback(async () => {
    await dispatch(fetchFavoritesAsync());
  }, [dispatch]);

  return {
    favorites,
    loading,
    error,
    isFavorite,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    refreshFavorites
  };
};
