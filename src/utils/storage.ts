/**
 * Safe localStorage wrapper with error handling
 */
export const storage = {
  /**
   * Get item from localStorage
   * @param key - Storage key
   * @returns Parsed value or null if not found or error occurs
   */
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error);
      return null;
    }
  },

  /**
   * Set item in localStorage
   * @param key - Storage key
   * @param value - Value to store (will be JSON stringified)
   */
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error);
    }
  },

  /**
   * Remove item from localStorage
   * @param key - Storage key
   */
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage key "${key}":`, error);
    }
  },

  /**
   * Clear all items from localStorage
   */
  clear: (): void => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};

export const STORAGE_KEYS = {
  FAVORITES: 'movievault_favorites',
  RECENTLY_VIEWED: 'movievault_recently_viewed',
  LANGUAGE: 'movievault_language',
  FAVORITES_MERGED: 'movievault_favorites_merged'
};
