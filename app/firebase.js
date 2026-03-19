import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCdpCMJdHointhf--zC4y3D1zLOVWi3pfM",
  authDomain: "fitnova-36a90.firebaseapp.com",
  projectId: "fitnova-36a90",
  storageBucket: "fitnova-36a90.firebasestorage.app",
  messagingSenderId: "175355672310",
  appId: "1:175355672310:web:4c7a5dfec6c804e43c9ed7",
};

// 🔥 FIX: prevent duplicate initialization
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
