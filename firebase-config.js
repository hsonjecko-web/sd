// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  orderBy, 
  serverTimestamp,
  doc,
  updateDoc,
  getDoc,
  setDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDVP5IRHetBo7JDSRLteQOFX4fhsts3ur0",
  authDomain: "chat-94032.firebaseapp.com",
  projectId: "chat-94032",
  storageBucket: "chat-94032.firebasestorage.app",
  messagingSenderId: "920803161623",
  appId: "1:920803161623:web:a2995a99c07b42af1d0e52"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

console.log('✅ Firebase initialized:', app.name);

export { 
  app, auth, db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  collection, addDoc, query, where, onSnapshot, 
  orderBy, serverTimestamp, doc, updateDoc, getDoc, setDoc, getDocs
};