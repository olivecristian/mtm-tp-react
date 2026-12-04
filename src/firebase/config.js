// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from 'firebase/auth'

// Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD99Si71Jh6XhRdU7qusXFlZhDVNLMmhDM",
  authDomain: "mtm-tp-react.firebaseapp.com",
  projectId: "mtm-tp-react",
  storageBucket: "mtm-tp-react.firebasestorage.app",
  messagingSenderId: "503768048402",
  appId: "1:503768048402:web:29632a7e832e56f6f489cb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app)
