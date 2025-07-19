// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDfMfwc_nc7Df95_bR26llUfRxi4Reu4sk",
  authDomain: "mla-fitness-tracker.firebaseapp.com",
  projectId: "mla-fitness-tracker",
  storageBucket: "mla-fitness-tracker.firebasestorage.app",
  messagingSenderId: "8540427497",
  appId: "1:8540427497:web:6556d83e9f48c150d70c78",
  measurementId: "G-4VJY37NQT8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
