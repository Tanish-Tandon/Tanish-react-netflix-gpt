// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDU_NaJQH4NIX59iahL8QellwlnRiymB7U",
  authDomain: "netx-gpt.firebaseapp.com",
  projectId: "netx-gpt",
  storageBucket: "netx-gpt.firebasestorage.app",
  messagingSenderId: "1004260543928",
  appId: "1:1004260543928:web:3a159e7a8d17683779134d",
  measurementId: "G-KTWY82FCMG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();