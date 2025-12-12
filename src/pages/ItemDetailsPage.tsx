import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Heart, Star, Award, Calendar, Clock, Loader } from 'lucide-react';
import { getMovieDetails } from '../services/apiService';
import { useFavorites } from '../hooks/useFavorites';
import type { OmdbMovieDetails } from '../types/omdb';
import toast from 'react-hot-toast';
import { storage, STORAGE_KEYS } from '../utils/storage';

export const ItemDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [movie, setMovie] = useState<OmdbMovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isMovieFavorite = movie ? isFavorite(movie.imdbID) : false;

  useEffect(() => {
    const fetchMovie = async () => {
      if (!id) return;

      setLoading(true);
      setError(null);

      try {
        const data = await getMovieDetails(id);
        setMovie(data);

        const recentlyViewed = storage.get<string[]>(STORAGE_KEYS.RECENTLY_VIEWED) || [];
        const updated = [id, ...recentlyViewed.filter(viewedId => viewedId !== id)].slice(0, 10);
        storage.set(STORAGE_KEYS.RECENTLY_VIEWED, updated);
      } catch (err: any) {
        setError(err.message || t('movieDetails.error'));
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id, t]);

  const handleToggleFavorite = async () => {
    if (!movie) return;

    try {
      await toggleFavorite(movie.imdbID);
      if (isMovieFavorite) {
        toast.success(t('favorites.removed'));
      } else {
        toast.success(t('favorites.added'));
      }
    } catch (error) {
      toast.error(t('errors.generic'));
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[calc(100vh-200px)]">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">{t('movieDetails.loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <p className="text-red-800 text-lg">{error || t('movieDetails.notFound')}</p>
          <button
            onClick={() => navigate('/movies')}
            className="mt-4 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('movieDetails.backToList')}
          </button>
        </div>
      </div>
    );
  }

  const posterUrl = movie.Poster !== 'N/A'
    ? movie.Poster
    : 'https://via.placeholder.com/400x600?text=No+Poster';

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/movies')}
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        {t('movieDetails.backToList')}
      </button>

      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
          <div className="lg:col-span-1">
            <img
              src={posterUrl}
              alt={movie.Title}
              className="w-full rounded-lg shadow-lg"
            />
            <button
              onClick={handleToggleFavorite}
              className="w-full mt-4 flex items-center justify-center gap-2 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${
                  isMovieFavorite ? 'fill-red-500 text-red-500' : 'text-white'
                }`}
              />
              <span>
                {isMovieFavorite ? t('favorites.remove') : t('favorites.add')}
              </span>
            </button>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{movie.Title}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{movie.Year}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{movie.Runtime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-semibold">{movie.imdbRating}</span>
                </div>
                {movie.Metascore !== 'N/A' && (
                  <div className="flex items-center gap-1">
                    <Award className="w-4 h-4 text-green-600" />
                    <span>Metascore: {movie.Metascore}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                  {t('movieDetails.genre')}
                </h3>
                <p className="text-gray-900">{movie.Genre}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                  {t('movieDetails.rated')}
                </h3>
                <p className="text-gray-900">{movie.Rated}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                  {t('movieDetails.released')}
                </h3>
                <p className="text-gray-900">{movie.Released}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                  {t('movieDetails.director')}
                </h3>
                <p className="text-gray-900">{movie.Director}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                  {t('movieDetails.writer')}
                </h3>
                <p className="text-gray-900">{movie.Writer}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                  {t('movieDetails.actors')}
                </h3>
                <p className="text-gray-900">{movie.Actors}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                  {t('movieDetails.language')}
                </h3>
                <p className="text-gray-900">{movie.Language}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-1">
                  {t('movieDetails.country')}
                </h3>
                <p className="text-gray-900">{movie.Country}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                {t('movieDetails.plot')}
              </h3>
              <p className="text-gray-900 leading-relaxed">{movie.Plot}</p>
            </div>

            {movie.Awards !== 'N/A' && (
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                  {t('movieDetails.awards')}
                </h3>
                <p className="text-gray-900">{movie.Awards}</p>
              </div>
            )}

            {movie.Ratings && movie.Ratings.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                  Ratings
                </h3>
                <div className="flex flex-wrap gap-4">
                  {movie.Ratings.map((rating, index) => (
                    <div key={index} className="bg-gray-100 px-4 py-2 rounded-lg">
                      <div className="text-xs text-gray-600">{rating.Source}</div>
                      <div className="font-semibold">{rating.Value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
