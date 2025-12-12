import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationBarProps {
  currentPage: number;
  totalResults: number;
  onPageChange: (page: number) => void;
}

export const PaginationBar = ({ currentPage, totalResults, onPageChange }: PaginationBarProps) => {
  const { t } = useTranslation();

  const totalPages = Math.ceil(totalResults / 10);

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  if (totalResults === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-lg shadow-md p-4">
      <div className="text-sm text-gray-600">
        {t('movies.results', { count: totalResults })}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="flex items-center gap-1 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">{t('pagination.previous')}</span>
        </button>

        <span className="px-4 py-2 text-sm font-medium">
          {t('pagination.page', { current: currentPage, total: totalPages })}
        </span>

        <button
          onClick={handleNext}
          disabled={currentPage >= totalPages}
          className="flex items-center gap-1 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <span className="hidden sm:inline">{t('pagination.next')}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
