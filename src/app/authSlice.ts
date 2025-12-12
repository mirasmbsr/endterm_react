import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User } from 'firebase/auth';
import toast from 'react-hot-toast';
import * as authService from '../services/authService';
import { mergeFavoritesOnLogin } from '../services/favoritesService';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  initializing: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  initializing: true
};

export const signupAsync = createAsyncThunk(
  'auth/signup',
  async ({ email, password, displayName }: { email: string; password: string; displayName?: string }) => {
    const user = await authService.signup(email, password, displayName);

    try {
      const mergedCount = await mergeFavoritesOnLogin(user.uid);
      if (mergedCount > 0) {
        toast.success(`Your ${mergedCount} local favorites were merged with your account`, { duration: 4000 });
      }
    } catch (error) {
      console.error('Failed to merge favorites:', error);
    }

    return user;
  }
);

export const loginAsync = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }) => {
    const user = await authService.login(email, password);

    try {
      const mergedCount = await mergeFavoritesOnLogin(user.uid);
      if (mergedCount > 0) {
        toast.success(`Your ${mergedCount} local favorites were merged with your account`, { duration: 4000 });
      }
    } catch (error) {
      console.error('Failed to merge favorites:', error);
    }

    return user;
  }
);

export const signoutAsync = createAsyncThunk(
  'auth/signout',
  async () => {
    await authService.signOut();
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
      state.initializing = false;
    },
    setMergeNotification: (state, action: PayloadAction<number>) => {
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(signupAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Signup failed';
      })
      .addCase(loginAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Login failed';
      })
      .addCase(signoutAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signoutAsync.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(signoutAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Signout failed';
      });
  }
});

export const { setUser, setMergeNotification, clearError } = authSlice.actions;
export default authSlice.reducer;
