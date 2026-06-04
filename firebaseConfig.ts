// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDkPyZar0JsTi9DOZPvU8M8GICx3pZ8Xv8",
  authDomain: "vyumba-app-2b3a8.firebaseapp.com",
  projectId: "vyumba-app-2b3a8",
  storageBucket: "vyumba-app-2b3a8.firebasestorage.app",
  messagingSenderId: "806518148471",
  appId: "1:806518148471:web:2a1df4199f5172de162572"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)