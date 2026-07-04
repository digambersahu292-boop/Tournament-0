import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getDatabase, ref, get, set, update, push, onValue } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyDX50_7qdwfMPo8eS30YsSmhae_3wIg82w",
  authDomain: "official-page-754d0.firebaseapp.com",
  databaseURL: "https://official-page-754d0-default-rtdb.firebaseio.com",
  projectId: "official-page-754d0",
  storageBucket: "official-page-754d0.firebasestorage.app",
  messagingSenderId: "280517420587",
  appId: "1:280517420587:web:abbcab3780678ea4cd6c6e",
  measurementId: "G-NJKE5LNXTS"
};

let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const db = getDatabase(app);
const auth = getAuth(app);

export { app, db, auth, ref, get, set, update, push, onValue, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut };
