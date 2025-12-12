import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import { store } from './store';
import { AppRouter } from '../routes/AppRouter';
import { setUser } from './authSlice';
import { fetchFavoritesAsync } from './favoritesSlice';
import { fetchProfileAsync } from './profileSlice';
import { subscribeToAuthState } from '../services/authService';
import '../i18n/i18n';

export const Providers = () => {
  useEffect(() => {
    const unsubscribe = subscribeToAuthState(async (user) => {
      store.dispatch(setUser(user));

      if (user) {
        store.dispatch(fetchFavoritesAsync());
        store.dispatch(fetchProfileAsync(user.uid));
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <Provider store={store}>
      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </Provider>
  );
};
