// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "prepguide-f459d.firebaseapp.com",
  projectId: "prepguide-f459d",
  storageBucket: "prepguide-f459d.firebasestorage.app",
  messagingSenderId: "1901074751",
  appId: "1:1901074751:web:1e45953cdb548120321b8a",
  measurementId: "G-W3YJEHF6VV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();