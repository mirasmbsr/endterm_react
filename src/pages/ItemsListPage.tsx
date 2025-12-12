import { useTranslation } from 'react-i18next';
import { useSearchParams, Link } from 'react-router-dom';
import { useMoviesQuery } from '../hooks/useMoviesQuery';
import { MovieGrid } from '../components/movies/MovieGrid';
import { MovieFilters } from '../components/movies/MovieFilters';
import { PaginationBar } from '../components/movies/PaginationBar';
import { AlertCircle, RefreshCw, WifiOff } from 'lucide-react';
import { useOfflineStatus } from '../hooks/useOfflineStatus';

export const ItemsListPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const isOnline = useOfflineStatus();
  const {
    movies,
    totalResults,
    loading,
    error,
    currentFilters,
    pageSize,
    updateFilters
  } = useMoviesQuery();

  const handleQueryChange = (query: string) => {
    updateFilters({ query });
  };

  const handleTypeChange = (type: string) => {
    updateFilters({ type });
  };

  const handleYearChange = (year: string) => {
    updateFilters({ year });
  };

  const handlePageSizeChange = (newPageSize: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('pageSize', newPageSize.toString());
    setSearchParams(newParams);
  };

  const handlePageChange = (page: number) => {
    updateFilters({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    updateFilters({ ...currentFilters });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">{t('nav.movies')}</h1>

      <div className="space-y-6">
        <MovieFilters
          query={currentFilters.query}
          type={currentFilters.type}
          year={currentFilters.year}
          pageSize={pageSize}
          onQueryChange={handleQueryChange}
          onTypeChange={handleTypeChange}
          onYearChange={handleYearChange}
          onPageSizeChange={handlePageSizeChange}
        />

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-start gap-3 mb-4">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-900 mb-1">{t('movies.error')}</h3>
                <p className="text-red-800">{error}</p>
                {!isOnline && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-700">
                    <WifiOff className="w-4 h-4" />
                    <span>{t('offline.banner')}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleRetry}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{t('common.retry')}</span>
              </button>
              {!isOnline && (
                <Link
                  to="/offline"
                  className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg transition-colors"
                >
                  <WifiOff className="w-4 h-4" />
                  <span>View Offline Page</span>
                </Link>
              )}
            </div>
          </div>
        )}

        {!loading && movies.length === 0 && !error && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <p className="text-gray-600 text-lg">{t('movies.noResults')}</p>
          </div>
        )}

        <MovieGrid movies={movies} loading={loading} itemsPerPage={pageSize} />

        {!loading && movies.length > 0 && (
          <PaginationBar
            currentPage={currentFilters.page}
            totalResults={totalResults}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};
