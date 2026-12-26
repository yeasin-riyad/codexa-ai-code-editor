// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "codexa-c7e2f.firebaseapp.com",
  projectId: "codexa-c7e2f",
  storageBucket: "codexa-c7e2f.firebasestorage.app",
  messagingSenderId: "795476547922",
  appId: "1:795476547922:web:78f76ca9ef429ee07ec28b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth(app);

export const googleProvider= new GoogleAuthProvider()