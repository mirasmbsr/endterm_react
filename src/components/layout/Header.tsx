import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Film, User, LogOut, Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { signoutAsync } from '../../app/authSlice';
import toast from 'react-hot-toast';

export const Header = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { profile } = useAppSelector((state) => state.profile);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await dispatch(signoutAsync()).unwrap();
      toast.success(t('auth.logoutSuccess'));
      navigate('/');
      setMobileMenuOpen(false);
    } catch (error) {
      toast.error(t('errors.generic'));
    }
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLangMenuOpen(false);
    setMobileMenuOpen(false);
  };

  const currentLang = i18n.language;

  return (
    <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold hover:text-blue-400 transition-colors">
            <Film className="w-8 h-8" />
            <span>{t('app.title')}</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-blue-400 transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/movies" className="hover:text-blue-400 transition-colors">
              {t('nav.movies')}
            </Link>
            <Link to="/favorites" className="hover:text-blue-400 transition-colors">
              {t('nav.favorites')}
            </Link>

            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1 hover:text-blue-400 transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span className="uppercase text-sm">{currentLang}</span>
              </button>
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 bg-slate-800 rounded-lg shadow-xl py-2 min-w-[120px]">
                  <button
                    onClick={() => changeLanguage('en')}
                    className="block w-full text-left px-4 py-2 hover:bg-slate-700 transition-colors"
                  >
                    English
                  </button>
                  <button
                    onClick={() => changeLanguage('ru')}
                    className="block w-full text-left px-4 py-2 hover:bg-slate-700 transition-colors"
                  >
                    Русский
                  </button>
                  <button
                    onClick={() => changeLanguage('kz')}
                    className="block w-full text-left px-4 py-2 hover:bg-slate-700 transition-colors"
                  >
                    Қазақша
                  </button>
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <>
                <Link to="/profile" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                  {profile?.photoURL ? (
                    <img
                      src={profile.photoURL}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover border-2 border-blue-400"
                    />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                  <span>{t('nav.profile')}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>{t('nav.logout')}</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-400 transition-colors">
                  {t('nav.login')}
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
                >
                  {t('nav.signup')}
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden hover:text-blue-400 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-3 pb-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block hover:text-blue-400 transition-colors"
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/movies"
              onClick={() => setMobileMenuOpen(false)}
              className="block hover:text-blue-400 transition-colors"
            >
              {t('nav.movies')}
            </Link>
            <Link
              to="/favorites"
              onClick={() => setMobileMenuOpen(false)}
              className="block hover:text-blue-400 transition-colors"
            >
              {t('nav.favorites')}
            </Link>

            <div className="border-t border-slate-700 pt-3 space-y-2">
              <button
                onClick={() => changeLanguage('en')}
                className="block w-full text-left hover:text-blue-400 transition-colors"
              >
                English
              </button>
              <button
                onClick={() => changeLanguage('ru')}
                className="block w-full text-left hover:text-blue-400 transition-colors"
              >
                Русский
              </button>
              <button
                onClick={() => changeLanguage('kz')}
                className="block w-full text-left hover:text-blue-400 transition-colors"
              >
                Қазақша
              </button>
            </div>

            {isAuthenticated ? (
              <div className="border-t border-slate-700 pt-3 space-y-3">
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 hover:text-blue-400 transition-colors"
                >
                  {profile?.photoURL ? (
                    <img
                      src={profile.photoURL}
                      alt="Profile"
                      className="w-6 h-6 rounded-full object-cover border-2 border-blue-400"
                    />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                  <span>{t('nav.profile')}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>{t('nav.logout')}</span>
                </button>
              </div>
            ) : (
              <div className="border-t border-slate-700 pt-3 space-y-3">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block hover:text-blue-400 transition-colors"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors text-center"
                >
                  {t('nav.signup')}
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};
