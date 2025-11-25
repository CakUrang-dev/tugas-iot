import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtzHi83tj9RIe0o_PMgg7mfwhJtsRVKyk",
  authDomain: "smartlantas-aaede.firebaseapp.com",
  databaseURL: "https://smartlantas-aaede-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smartlantas-aaede",
  storageBucket: "smartlantas-aaede.firebasestorage.app",
  messagingSenderId: "628132663677",
  appId: "1:628132663677:web:796a6fcac87f8e0e92fc14",
  measurementId: "G-E47NHW9ENV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get Realtime Database reference
const database = getDatabase(app);

// Get Auth reference
const auth = getAuth(app);

// Set persistence (optional, helps maintain login state)
auth.setPersistence = auth.setPersistence || (() => Promise.resolve());

export { app, auth, database };

