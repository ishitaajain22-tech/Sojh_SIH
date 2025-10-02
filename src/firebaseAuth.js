import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClEyXxP9jIic8bppdunj6hGMpg35N-fc8",
  authDomain: "edudash-8286a.firebaseapp.com",
  projectId: "edudash-8286a",
  storageBucket: "edudash-8286a.firebasestorage.app",
  messagingSenderId: "370534238337",
  appId: "1:370534238337:web:0697adbbd07712be75a580",
  measurementId: "G-SCXWTVJQ65"
};
//duplicate theek hoga
const app = !getApps().length ? initializeApp(firebaseConfig, "authApp") : getApps().find(a => a.name === "authApp");

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

export default app;
