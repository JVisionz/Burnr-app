import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebaseConfig';

// Save user profile to Firestore
export const saveProfile = async (userId, profileData) => {
  try {
    console.log('Saving to Firestore:', userId, profileData)
    await setDoc(doc(db, 'users', userId), profileData);
    console.log('Profile saved!');
  } catch (error) {
    console.error('Error saving profile:', error.message);
  }
};

// Optional: Fetch user profile (used in HomeScreen)
export const fetchProfile = async (userId) => {
  const docSnap = await getDoc(doc(db, 'users', userId));
  if (docSnap.exists()) return docSnap.data();
  else return null;

};
