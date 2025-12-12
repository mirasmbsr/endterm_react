import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Loader } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import { getMovieDetails } from '../services/apiService';
import { MovieCard } from '../components/movies/MovieCard';
import type { OmdbSearchResult } from '../types/omdb';

export const FavoritesPage = () => {
  const { t } = useTranslation();
  const { favorites, refreshFavorites } = useFavorites();
  const [movies, setMovies] = useState<OmdbSearchResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavoriteMovies = async () => {
      await refreshFavorites();
    };

    fetchFavoriteMovies();
  }, [refreshFavorites]);

  useEffect(() => {
    const loadMovieDetails = async () => {
      if (favorites.length === 0) {
        setLoading(false);
        setMovies([]);
        return;
      }

      setLoading(true);
      try {
        const moviePromises = favorites.map(id => getMovieDetails(id));
        const movieDetails = await Promise.all(moviePromises);

        const searchResults: OmdbSearchResult[] = movieDetails.map(movie => ({
          Title: movie.Title,
          Year: movie.Year,
          imdbID: movie.imdbID,
          Type: movie.Type,
          Poster: movie.Poster
        }));

        setMovies(searchResults);
      } catch (error) {
        console.error('Error loading favorite movies:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMovieDetails();
  }, [favorites]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">{t('favorites.title')}</h1>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-gray-600">{t('common.loading')}</p>
          </div>
        </div>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">{t('favorites.title')}</h1>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
          <Heart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">{t('favorites.empty')}</h2>
          <p className="text-gray-600">{t('favorites.emptyDescription')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-10 h-10 text-red-500 fill-current" />
        <h1 className="text-4xl font-bold">{t('favorites.title')}</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};
