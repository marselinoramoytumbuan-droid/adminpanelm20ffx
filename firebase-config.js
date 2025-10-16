// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAAnGpfrXk2fgSc9Z3OVQ-IIp2a5SEby0Y",
  authDomain: "m20ffx-a7c56.firebaseapp.com",
  databaseURL: "https://m20ffx-a7c56-default-rtdb.firebaseio.com",
  projectId: "m20ffx-a7c56",
  storageBucket: "m20ffx-a7c56.firebasestorage.app",
  messagingSenderId: "79171004863",
  appId: "1:79171004863:web:bfa40c6f02150ab26bd90a",
  measurementId: "G-0WW17Y9XS0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };