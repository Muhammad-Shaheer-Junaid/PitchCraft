import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from './config';

export const signUp = (email, password) => {
  if (!auth) {
    return Promise.reject(new Error('Firebase not configured. Please add API keys to .env file'));
  }
  return createUserWithEmailAndPassword(auth, email, password);
};

export const signIn = (email, password) => {
  if (!auth) {
    return Promise.reject(new Error('Firebase not configured. Please add API keys to .env file'));
  }
  return signInWithEmailAndPassword(auth, email, password);
};

export const logOut = () => {
  if (!auth) {
    return Promise.reject(new Error('Firebase not configured. Please add API keys to .env file'));
  }
  return signOut(auth);
};

export const onAuthChange = (callback) => {
  if (!auth) {
    // If Firebase is not configured, just call callback with null user
    callback(null);
    return () => {}; // Return empty unsubscribe function
  }
  return onAuthStateChanged(auth, callback);
};

