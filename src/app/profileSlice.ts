import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { UserProfile } from '../types/firebase';
import * as authService from '../services/authService';
import * as profileService from '../services/profileService';

interface ProfileState {
  profile: UserProfile | null;
  loading: boolean;
  uploading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profile: null,
  loading: false,
  uploading: false,
  error: null
};

export const fetchProfileAsync = createAsyncThunk(
  'profile/fetch',
  async (uid: string) => {
    const profile = await authService.getUserProfile(uid);
    return profile;
  }
);

export const uploadProfilePictureAsync = createAsyncThunk(
  'profile/uploadPicture',
  async (file: Blob) => {
    const photoURL = await profileService.uploadProfilePicture(file);
    return photoURL;
  }
);

export const updateDisplayNameAsync = createAsyncThunk(
  'profile/updateDisplayName',
  async (displayName: string) => {
    await profileService.updateDisplayName(displayName);
    return displayName;
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setProfile: (state, action: PayloadAction<UserProfile | null>) => {
      state.profile = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfileAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchProfileAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch profile';
      })
      .addCase(uploadProfilePictureAsync.pending, (state) => {
        state.uploading = true;
        state.error = null;
      })
      .addCase(uploadProfilePictureAsync.fulfilled, (state, action) => {
        state.uploading = false;
        if (state.profile) {
          state.profile.photoURL = action.payload;
        }
      })
      .addCase(uploadProfilePictureAsync.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.error.message || 'Failed to upload profile picture';
      })
      .addCase(updateDisplayNameAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateDisplayNameAsync.fulfilled, (state, action) => {
        state.loading = false;
        if (state.profile) {
          state.profile.displayName = action.payload;
        }
      })
      .addCase(updateDisplayNameAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update display name';
      });
  }
});

export const { clearError, setProfile } = profileSlice.actions;
export default profileSlice.reducer;
