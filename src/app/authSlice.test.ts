import { describe, it, expect } from 'vitest';
import authReducer, { setUser, clearError } from './authSlice';

describe('authSlice', () => {
  const initialState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    initializing: true
  };

  it('should return the initial state', () => {
    expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle setUser with user', () => {
    const mockUser = {
      uid: '123',
      email: 'test@example.com',
      emailVerified: false,
      isAnonymous: false,
      metadata: {},
      providerData: [],
      refreshToken: '',
      tenantId: null,
      delete: async () => {},
      getIdToken: async () => '',
      getIdTokenResult: async () => ({} as any),
      reload: async () => {},
      toJSON: () => ({}),
      displayName: null,
      phoneNumber: null,
      photoURL: null,
      providerId: 'firebase'
    } as any;

    const newState = authReducer(initialState, setUser(mockUser));

    expect(newState.user).toEqual(mockUser);
    expect(newState.isAuthenticated).toBe(true);
    expect(newState.initializing).toBe(false);
  });

  it('should handle setUser with null', () => {
    const stateWithUser = {
      ...initialState,
      user: {} as any,
      isAuthenticated: true
    };

    const newState = authReducer(stateWithUser, setUser(null));

    expect(newState.user).toBeNull();
    expect(newState.isAuthenticated).toBe(false);
    expect(newState.initializing).toBe(false);
  });

  it('should handle clearError', () => {
    const stateWithError = {
      ...initialState,
      error: 'Some error'
    };

    const newState = authReducer(stateWithError, clearError());

    expect(newState.error).toBeNull();
  });
});
