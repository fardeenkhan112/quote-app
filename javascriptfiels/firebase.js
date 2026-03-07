// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyDw-c7KMsjnzZXMtOfEn75G2HJZolO5c-Y",
    authDomain: "quote-68a62.firebaseapp.com",
    projectId: "quote-68a62",
    storageBucket: "quote-68a62.firebasestorage.app",
    messagingSenderId: "1050444120210",
    appId: "1:1050444120210:web:98d943abb20f74f1a4664b",
    measurementId: "G-MJTC1J2XBH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export auth and db for other JS files
export const auth = getAuth(app);
export const db = getFirestore(app);