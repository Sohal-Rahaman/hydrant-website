// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6IhpLeJMYGVL7BXxQ-h9Pyl4WNoL0RM4",
  authDomain: "hydrant-water-delivery.firebaseapp.com",
  databaseURL: "https://hydrant-water-delivery-default-rtdb.firebaseio.com",
  projectId: "hydrant-water-delivery",
  storageBucket: "hydrant-water-delivery.firebasestorage.app",
  messagingSenderId: "257713282772",
  appId: "1:257713282772:web:3f2cad6b7d1a5690786541",
  measurementId: "G-VTZVZMMCFD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics and get a reference to the service
let analytics;
if (typeof window !== 'undefined') {
  // Only initialize analytics in the browser environment
  analytics = getAnalytics(app);
}

export { app, analytics };