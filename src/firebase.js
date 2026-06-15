import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDiHdIGBqxd-asXc4AUjo6eRnKmiVQphsA",
  authDomain: "friend-teacher.firebaseapp.com",
  projectId: "friend-teacher",
  storageBucket: "friend-teacher.firebasestorage.app",
  messagingSenderId: "770659995523",
  appId: "1:770659995523:web:559f30be2222d476cc30b6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const microsoftProvider = new OAuthProvider('microsoft.com');

// Constant credentials that are locked (read-only / cannot be modified)
export const LOCKED_CREDENTIALS = {
  parent: {
    email: "padre@friendteacher.com",
    password: "PadreSecurePassword123!"
  },
  tutor: {
    email: "tutor@friendteacher.com",
    password: "TutorSecurePassword123!"
  }
};
