// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsrxxm54W0j-2hqay08ZTzldILTxVXChA",
  authDomain: "ai-travel-palnner-1975c.firebaseapp.com",
  projectId: "ai-travel-palnner-1975c",
  storageBucket: "ai-travel-palnner-1975c.appspot.com",
  messagingSenderId: "427170387081",
  appId: "1:427170387081:web:5bf9d6efc9aeb1e4ad2258",
  measurementId: "G-CV4L56LFN2"
};

// Initialize Firebase
let app;
let auth;

if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
} else {
  app = getApp();
  auth = getAuth(app);
}

export { app, auth };
export const db = getFirestore(app);
