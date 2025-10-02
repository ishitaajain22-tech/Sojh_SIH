// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCA_rRGOnQ26OSvCcsoA_ZnnUk9Dd4p1t4",
  authDomain: "sojh1-48260.firebaseapp.com",
  projectId: "sojh1-48260",
  storageBucket: "sojh1-48260.firebasestorage.app",
  messagingSenderId: "602262322757",
  appId: "1:602262322757:web:45ccc34732f170b71d6d2c"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);