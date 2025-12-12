import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  query,
  orderBy
} from 'firebase/firestore';
import { db, auth } from './firebase.config';
import { storage, STORAGE_KEYS } from '../utils/storage';
import type { Favorite } from '../types/firebase';

/**
 * Get favorites for current user (guest or authenticated)
 * Guest: returns from localStorage
 * Authenticated: returns from Firestore
 */
export const getFavorites = async (): Promise<string[]> => {
  const user = auth?.currentUser;

  if (!user) {
    const localFavorites = storage.get<string[]>(STORAGE_KEYS.FAVORITES) || [];
    return localFavorites;
  }

  if (!db) {
    throw new Error('Firebase is not configured.');
  }

  try {
    const favoritesRef = collection(db, 'users', user.uid, 'favorites');
    const q = query(favoritesRef, orderBy('addedAt', 'desc'));
    const querySnapshot = await getDocs(q);

    const favorites: string[] = [];
    querySnapshot.forEach((doc) => {
      favorites.push(doc.id);
    });

    return favorites;
  } catch (error: any) {
    console.error('Error fetching favorites from Firestore:', error);
    return [];
  }
};

/**
 * Add movie to favorites
 * Guest: saves to localStorage
 * Authenticated: saves to Firestore
 */
export const addFavorite = async (imdbID: string): Promise<void> => {
  const user = auth?.currentUser;

  if (!user) {
    const localFavorites = storage.get<string[]>(STORAGE_KEYS.FAVORITES) || [];
    if (!localFavorites.includes(imdbID)) {
      localFavorites.push(imdbID);
      storage.set(STORAGE_KEYS.FAVORITES, localFavorites);
    }
    return;
  }

  if (!db) {
    throw new Error('Firebase is not configured.');
  }

  try {
    const favoriteRef = doc(db, 'users', user.uid, 'favorites', imdbID);
    const favorite: Favorite = {
      imdbID,
      addedAt: Date.now()
    };
    await setDoc(favoriteRef, favorite);
  } catch (error: any) {
    throw new Error(error.message || 'Failed to add favorite');
  }
};

/**
 * Remove movie from favorites
 * Guest: removes from localStorage
 * Authenticated: removes from Firestore
 */
export const removeFavorite = async (imdbID: string): Promise<void> => {
  const user = auth?.currentUser;

  if (!user) {
    const localFavorites = storage.get<string[]>(STORAGE_KEYS.FAVORITES) || [];
    const filtered = localFavorites.filter(id => id !== imdbID);
    storage.set(STORAGE_KEYS.FAVORITES, filtered);
    return;
  }

  if (!db) {
    throw new Error('Firebase is not configured.');
  }

  try {
    const favoriteRef = doc(db, 'users', user.uid, 'favorites', imdbID);
    await deleteDoc(favoriteRef);
  } catch (error: any) {
    throw new Error(error.message || 'Failed to remove favorite');
  }
};

/**
 * Check if a movie is in favorites
 */
export const isFavorite = async (imdbID: string): Promise<boolean> => {
  const favorites = await getFavorites();
  return favorites.includes(imdbID);
};

/**
 * Merge local favorites with Firestore on login
 * Called automatically after successful authentication
 */
export const mergeFavoritesOnLogin = async (uid: string): Promise<number> => {
  if (!db) {
    throw new Error('Firebase is not configured.');
  }

  const wasMerged = storage.get<boolean>(STORAGE_KEYS.FAVORITES_MERGED);
  if (wasMerged) {
    return 0;
  }

  const localFavorites = storage.get<string[]>(STORAGE_KEYS.FAVORITES) || [];

  if (localFavorites.length === 0) {
    return 0;
  }

  try {
    const firestoreFavorites = await getFavorites();
    const newFavorites = localFavorites.filter(id => !firestoreFavorites.includes(id));

    for (const imdbID of newFavorites) {
      const favoriteRef = doc(db, 'users', uid, 'favorites', imdbID);
      const favorite: Favorite = {
        imdbID,
        addedAt: Date.now()
      };
      await setDoc(favoriteRef, favorite);
    }

    storage.remove(STORAGE_KEYS.FAVORITES);
    storage.set(STORAGE_KEYS.FAVORITES_MERGED, true);

    return newFavorites.length;
  } catch (error: any) {
    console.error('Error merging favorites:', error);
    throw new Error(error.message || 'Failed to merge favorites');
  }
};
