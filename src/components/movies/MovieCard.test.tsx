import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MovieCard } from './MovieCard';
import authReducer from '../../app/authSlice';
import favoritesReducer from '../../app/favoritesSlice';
import moviesReducer from '../../app/moviesSlice';
import profileReducer from '../../app/profileSlice';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'en' }
  })
}));

vi.mock('react-hot-toast', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn()
  }
}));

const createTestStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      favorites: favoritesReducer,
      movies: moviesReducer,
      profile: profileReducer
    }
  });
};

const mockMovie = {
  Title: 'Test Movie',
  Year: '2024',
  imdbID: 'tt1234567',
  Type: 'movie',
  Poster: 'https://example.com/poster.jpg'
};

describe('MovieCard', () => {
  it('should render movie title', () => {
    const store = createTestStore();

    render(
      <Provider store={store}>
        <BrowserRouter>
          <MovieCard movie={mockMovie} />
        </BrowserRouter>
      </Provider>
    );

    expect(screen.getByText('Test Movie')).toBeDefined();
  });

  it('should render movie year', () => {
    const store = createTestStore();

    render(
      <Provider store={store}>
        <BrowserRouter>
          <MovieCard movie={mockMovie} />
        </BrowserRouter>
      </Provider>
    );

    expect(screen.getByText('2024')).toBeDefined();
  });

  it('should render movie type', () => {
    const store = createTestStore();

    render(
      <Provider store={store}>
        <BrowserRouter>
          <MovieCard movie={mockMovie} />
        </BrowserRouter>
      </Provider>
    );

    expect(screen.getByText('movie')).toBeDefined();
  });
});
