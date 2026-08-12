// ============================================================
// FIREBASE CONFIGURATION — TransitGo
// ============================================================
const firebaseConfig = {
  apiKey: "AIzaSyChyg2JMmV6IL-iAEx_CbbkWS9vYgDbLiA",
  authDomain: "transitgo-6f16f.firebaseapp.com",
  projectId: "transitgo-6f16f",
  storageBucket: "transitgo-6f16f.firebasestorage.app",
  messagingSenderId: "321804563842",
  appId: "1:321804563842:web:7c0726cbdd3bb38cc60b9b",
  measurementId: "G-PEYSGQXWQC"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
const auth = firebase.auth();
const db   = firebase.firestore();

// Enable offline persistence
db.enablePersistence().catch((err) => {
  console.warn("Offline persistence not available:", err.code);
});
