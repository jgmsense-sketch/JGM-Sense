import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  initializeAuth
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Unified Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCfen2YeAMkRqWrhyoQ7t0Oxnjs0zf02pw",
  authDomain: "jgm-sense-bbed9.firebaseapp.com",
  databaseURL: "https://jgm-sense-bbed9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "jgm-sense-bbed9",
  storageBucket: "jgm-sense-bbed9.firebasestorage.app",
  messagingSenderId: "864904306291",
  appId: "1:864904306291:web:852e2c8151067b610e5406",
};

// Prevent re-initialization error on app reload/fast-refresh
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Helper to safely fetch persistence function from firebase internals without TS error
const getPersistence = () => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { getReactNativePersistence } = require('@firebase/auth');
    return getReactNativePersistence(AsyncStorage);
  } catch (e) {
    return undefined;
  }
};

// Initialize Auth with AsyncStorage Persistence safely
export const auth = (() => {
  try {
    const persistence = getPersistence();
    return initializeAuth(app, persistence ? { persistence } : {});
  } catch (e) {
    return getAuth(app);
  }
})();

// Export Firebase Services
export const db = getFirestore(app);

export default app;