import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Loader } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { OfflineBanner } from '../components/layout/OfflineBanner';
import { ProtectedRoute } from './ProtectedRoute';

const HomePage = lazy(() => import('../pages/HomePage').then(m => ({ default: m.HomePage })));
const LoginPage = lazy(() => import('../pages/LoginPage').then(m => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import('../pages/SignupPage').then(m => ({ default: m.SignupPage })));
const ItemsListPage = lazy(() => import('../pages/ItemsListPage').then(m => ({ default: m.ItemsListPage })));
const ItemDetailsPage = lazy(() => import('../pages/ItemDetailsPage').then(m => ({ default: m.ItemDetailsPage })));
const FavoritesPage = lazy(() => import('../pages/FavoritesPage').then(m => ({ default: m.FavoritesPage })));
const ProfilePage = lazy(() => import('../pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const OfflinePage = lazy(() => import('../pages/OfflinePage').then(m => ({ default: m.OfflinePage })));

const LoadingFallback = () => (
  <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
    <Loader className="w-12 h-12 animate-spin text-blue-600" />
  </div>
);

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <OfflineBanner />
        <Header />
        <main className="flex-1">
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/movies" element={<ItemsListPage />} />
              <Route path="/movies/:id" element={<ItemDetailsPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route path="/offline" element={<OfflinePage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};
