
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyArHowW5Olyuz1K1q7KaIuZRGgMd0HBpQA",
  authDomain: "hackathon-7aeee.firebaseapp.com",
  projectId: "hackathon-7aeee",
  storageBucket: "hackathon-7aeee.firebasestorage.app",
  messagingSenderId: "1068928340218",
  appId: "1:1068928340218:web:e33d57bb7df949e0183943",
  measurementId: "G-93EXX85BYS"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
