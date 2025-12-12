import { useTranslation } from 'react-i18next';
import { WifiOff } from 'lucide-react';
import { Link } from 'react-router-dom';

export const OfflinePage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <WifiOff className="w-24 h-24 mx-auto mb-6 text-gray-400" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('offline.title')}</h1>
        <p className="text-lg text-gray-600 mb-8">{t('offline.description')}</p>
        <Link
          to="/favorites"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
        >
          {t('nav.favorites')}
        </Link>
      </div>
    </div>
  );
};
