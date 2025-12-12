import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase.config';
import type { UserProfile, AuthError } from '../types/firebase';

/**
 * Sign up a new user with email and password
 * Creates user profile in Firestore
 */
export const signup = async (
  email: string,
  password: string,
  displayName?: string
): Promise<User> => {
  if (!auth || !db) {
    throw new Error('Firebase is not configured. Please add your Firebase credentials to .env file.');
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userProfile: Omit<UserProfile, 'uid'> = {
      email: user.email!,
      displayName: displayName || '',
      photoURL: '',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    await setDoc(doc(db, 'users', user.uid), userProfile);

    return user;
  } catch (error: any) {
    const authError: AuthError = {
      code: error.code || 'unknown',
      message: error.message || 'An error occurred during signup'
    };
    throw authError;
  }
};

/**
 * Sign in existing user with email and password
 */
export const login = async (email: string, password: string): Promise<User> => {
  if (!auth) {
    throw new Error('Firebase is not configured. Please add your Firebase credentials to .env file.');
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    const authError: AuthError = {
      code: error.code || 'unknown',
      message: error.message || 'An error occurred during login'
    };
    throw authError;
  }
};

/**
 * Sign out current user
 */
export const signOut = async (): Promise<void> => {
  if (!auth) {
    throw new Error('Firebase is not configured.');
  }

  try {
    await firebaseSignOut(auth);
  } catch (error: any) {
    throw new Error(error.message || 'An error occurred during sign out');
  }
};

/**
 * Get user profile from Firestore
 */
export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  if (!db) {
    throw new Error('Firebase is not configured.');
  }

  try {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { uid, ...docSnap.data() } as UserProfile;
    }
    return null;
  } catch (error: any) {
    console.error('Error fetching user profile:', error);
    return null;
  }
};

/**
 * Subscribe to auth state changes
 */
export const subscribeToAuthState = (callback: (user: User | null) => void): (() => void) => {
  if (!auth) {
    return () => {};
  }

  return onAuthStateChanged(auth, callback);
};
