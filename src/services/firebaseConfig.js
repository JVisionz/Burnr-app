// firebaseConfig.js
// firebaseConfig.js
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import {
  getReactNativePersistence,
  initializeAuth
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB1HzXn_hJeHR9GS5sqhPUC2N87IBvZwOk",
  authDomain: "burnr-app.firebaseapp.com",
  projectId: "burnr-app",
  storageBucket: "burnr-app.firebasestorage.app",
  messagingSenderId: "794634749513",
  appId: '1:794634749513:web:29a56e0a412d1dc65da198',
};

const app = initializeApp(firebaseConfig);

//Use async storage for auth persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

const db = getFirestore(app);

export { auth, db };

