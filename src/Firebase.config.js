// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCkO6egksgMxLw5WpE1zM2pJS_CetsliE8",
  authDomain: "simple-firebase-auth-1cbb0.firebaseapp.com",
  projectId: "simple-firebase-auth-1cbb0",
  storageBucket: "simple-firebase-auth-1cbb0.firebasestorage.app",
  messagingSenderId: "199889376396",
  appId: "1:199889376396:web:c4fc30b72a6dc0fca817a9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);