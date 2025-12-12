import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useFavorites } from '../../hooks/useFavorites';
import type { OmdbSearchResult } from '../../types/omdb';
import toast from 'react-hot-toast';

interface MovieCardProps {
  movie: OmdbSearchResult;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  const { t } = useTranslation();
  const { isFavorite, toggleFavorite } = useFavorites();
  const isMovieFavorite = isFavorite(movie.imdbID);

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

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

  const posterUrl = movie.Poster !== 'N/A'
    ? movie.Poster
    : 'https://via.placeholder.com/300x450?text=No+Poster';

  return (
    <Link
      to={`/movies/${movie.imdbID}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
    >
      <div className="relative overflow-hidden">
        <img
          src={posterUrl}
          alt={movie.Title}
          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <button
          onClick={handleToggleFavorite}
          className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg"
          aria-label={isMovieFavorite ? t('favorites.remove') : t('favorites.add')}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isMovieFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`}
          />
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {movie.Title}
        </h3>
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>{movie.Year}</span>
          <span className="capitalize bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {movie.Type}
          </span>
        </div>
      </div>
    </Link>
  );
};
