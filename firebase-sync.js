// firebase-sync.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAh7SrMqY1WCJ_8a79dyFws98Ue2chaUc0",
  authDomain: "xpower3-1f5fd.firebaseapp.com",
  projectId: "xpower3-1f5fd",
  storageBucket: "xpower3-1f5fd.firebasestorage.app",
  messagingSenderId: "915610586058",
  appId: "1:915610586058:web:907839b2fcad344b0d9d33"
};

// تهيئة Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// تصدير الدوال لكي نستخدمها في index.html
export { db, collection, onSnapshot, addDoc, updateDoc, doc, serverTimestamp };
