// Firebase configuration and initialization
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCwqeuHAy3mxlkJSAJOp6V54pg6jUlFU3E",
  authDomain: "queenb-45570.firebaseapp.com",
  projectId: "queenb-45570",
  storageBucket: "queenb-45570.firebasestorage.app",
  messagingSenderId: "804702135567",
  appId: "1:804702135567:web:1885e20bd81cd7244c0a7a",
  measurementId: "G-TJR6VRTMGT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

export default app;