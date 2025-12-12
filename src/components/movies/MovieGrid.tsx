import { MovieCard } from './MovieCard';
import { SkeletonCard } from './SkeletonCard';
import type { OmdbSearchResult } from '../../types/omdb';

interface MovieGridProps {
  movies: OmdbSearchResult[];
  loading?: boolean;
  itemsPerPage?: number;
}

export const MovieGrid = ({ movies, loading = false, itemsPerPage = 10 }: MovieGridProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {Array.from({ length: itemsPerPage }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};
