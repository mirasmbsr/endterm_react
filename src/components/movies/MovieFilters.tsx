import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';

interface MovieFiltersProps {
  query: string;
  type: string;
  year: string;
  pageSize: number;
  onQueryChange: (query: string) => void;
  onTypeChange: (type: string) => void;
  onYearChange: (year: string) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export const MovieFilters = ({
  query,
  type,
  year,
  pageSize,
  onQueryChange,
  onTypeChange,
  onYearChange,
  onPageSizeChange
}: MovieFiltersProps) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={t('movies.searchPlaceholder')}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('movies.type')}
          </label>
          <select
            value={type}
            onChange={(e) => onTypeChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          >
            <option value="movie">{t('movies.movieType.movie')}</option>
            <option value="series">{t('movies.movieType.series')}</option>
            <option value="episode">{t('movies.movieType.episode')}</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('movies.year')}
          </label>
          <input
            type="text"
            value={year}
            onChange={(e) => onYearChange(e.target.value)}
            placeholder="2024"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('movies.pageSize')}
          </label>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(parseInt(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          >
            <option value="5">5 {t('movies.itemsPerPage')}</option>
            <option value="10">10 {t('movies.itemsPerPage')}</option>
            <option value="20">20 {t('movies.itemsPerPage')}</option>
          </select>
        </div>
      </div>
    </div>
  );
};
