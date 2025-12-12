import { describe, it, expect } from 'vitest';
import favoritesReducer, { addFavoriteAsync, removeFavoriteAsync } from './favoritesSlice';

describe('favoritesSlice', () => {
  const initialState = {
    favorites: [],
    loading: false,
    error: null
  };

  it('should return the initial state', () => {
    expect(favoritesReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle addFavoriteAsync.fulfilled', () => {
    const action = {
      type: addFavoriteAsync.fulfilled.type,
      payload: 'tt1234567'
    };

    const newState = favoritesReducer(initialState, action);

    expect(newState.favorites).toContain('tt1234567');
    expect(newState.favorites.length).toBe(1);
  });

  it('should not add duplicate favorites', () => {
    const stateWithFavorite = {
      ...initialState,
      favorites: ['tt1234567']
    };

    const action = {
      type: addFavoriteAsync.fulfilled.type,
      payload: 'tt1234567'
    };

    const newState = favoritesReducer(stateWithFavorite, action);

    expect(newState.favorites.length).toBe(1);
    expect(newState.favorites).toEqual(['tt1234567']);
  });

  it('should handle removeFavoriteAsync.fulfilled', () => {
    const stateWithFavorites = {
      ...initialState,
      favorites: ['tt1234567', 'tt7654321', 'tt9999999']
    };

    const action = {
      type: removeFavoriteAsync.fulfilled.type,
      payload: 'tt7654321'
    };

    const newState = favoritesReducer(stateWithFavorites, action);

    expect(newState.favorites).not.toContain('tt7654321');
    expect(newState.favorites).toEqual(['tt1234567', 'tt9999999']);
    expect(newState.favorites.length).toBe(2);
  });

  it('should handle multiple add and remove operations', () => {
    let state = initialState;

    state = favoritesReducer(state, {
      type: addFavoriteAsync.fulfilled.type,
      payload: 'tt1111111'
    });

    state = favoritesReducer(state, {
      type: addFavoriteAsync.fulfilled.type,
      payload: 'tt2222222'
    });

    state = favoritesReducer(state, {
      type: addFavoriteAsync.fulfilled.type,
      payload: 'tt3333333'
    });

    expect(state.favorites.length).toBe(3);

    state = favoritesReducer(state, {
      type: removeFavoriteAsync.fulfilled.type,
      payload: 'tt2222222'
    });

    expect(state.favorites.length).toBe(2);
    expect(state.favorites).toEqual(['tt1111111', 'tt3333333']);
  });

  it('should handle addFavoriteAsync.pending', () => {
    const action = { type: addFavoriteAsync.pending.type };
    const newState = favoritesReducer(initialState, action);

    expect(newState.error).toBeNull();
  });

  it('should handle addFavoriteAsync.rejected', () => {
    const action = {
      type: addFavoriteAsync.rejected.type,
      error: { message: 'Failed to add favorite' }
    };

    const newState = favoritesReducer(initialState, action);

    expect(newState.error).toBe('Failed to add favorite');
  });
});
