import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDYzY3laX80ZwVePWEfZWJKhRHquoW74jQ",
  authDomain: "portfolio-3af4e.firebaseapp.com",
  projectId: "portfolio-3af4e",
  storageBucket: "portfolio-3af4e.firebasestorage.app",
  messagingSenderId: "508450544262",
  appId: "1:508450544262:web:0196a34ea3eeddc8fa0f07",
  measurementId: "G-HYRTE0YNJN",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
