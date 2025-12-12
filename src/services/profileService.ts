import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { doc, updateDoc } from 'firebase/firestore';
import { storage as firebaseStorage, db, auth } from './firebase.config';

/**
 * Upload profile picture to Firebase Storage and update user profile
 * @param file - Compressed image blob from Web Worker
 * @returns Download URL of uploaded image
 */
export const uploadProfilePicture = async (file: Blob): Promise<string> => {
  const user = auth?.currentUser;

  if (!user) {
    throw new Error('User must be authenticated to upload profile picture');
  }

  if (!firebaseStorage || !db) {
    throw new Error('Firebase is not configured.');
  }

  try {
    const timestamp = Date.now();
    const fileName = `${timestamp}.jpg`;
    const storageRef = ref(firebaseStorage, `profilePictures/${user.uid}/${fileName}`);

    const snapshot = await uploadBytes(storageRef, file, {
      contentType: 'image/jpeg'
    });

    const downloadURL = await getDownloadURL(snapshot.ref);

    const userDocRef = doc(db, 'users', user.uid);
    await updateDoc(userDocRef, {
      photoURL: downloadURL,
      updatedAt: Date.now()
    });

    return downloadURL;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to upload profile picture');
  }
};

/**
 * Update user display name
 */
export const updateDisplayName = async (displayName: string): Promise<void> => {
  const user = auth?.currentUser;

  if (!user) {
    throw new Error('User must be authenticated');
  }

  if (!db) {
    throw new Error('Firebase is not configured.');
  }

  try {
    const userDocRef = doc(db, 'users', user.uid);
    await updateDoc(userDocRef, {
      displayName,
      updatedAt: Date.now()
    });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to update display name');
  }
};
