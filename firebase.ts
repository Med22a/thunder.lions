
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAcI56PgLo_4em6pBSPuey6rD_LozVmguQ",
  authDomain: "thunder-lions.firebaseapp.com",
  projectId: "thunder-lions",
  storageBucket: "thunder-lions.firebasestorage.app",
  messagingSenderId: "703173349344",
  appId: "1:703173349344:web:505badf3743476d97b6585",
  measurementId: "G-LYWTMN6L0Z"
};

const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, analytics, auth, googleProvider };
