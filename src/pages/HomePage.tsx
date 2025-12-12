import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Film, Search, Heart, Wifi, RefreshCw } from 'lucide-react';

export const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Film className="w-20 h-20 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-6">{t('home.welcome')}</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            {t('home.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/movies"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg"
            >
              {t('home.cta.browse')}
            </Link>
            <Link
              to="/signup"
              className="bg-blue-700 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-800 transition-colors shadow-lg border-2 border-white"
            >
              {t('home.cta.signup')}
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">{t('home.features.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('home.features.search')}</h3>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('home.features.favorites')}</h3>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wifi className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('home.features.offline')}</h3>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('home.features.sync')}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};
