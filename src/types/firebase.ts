export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: number;
  updatedAt: number;
}

export interface Favorite {
  imdbID: string;
  addedAt: number;
}

export interface AuthError {
  code: string;
  message: string;
}
