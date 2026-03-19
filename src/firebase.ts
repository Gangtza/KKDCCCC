import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD2jUqpajrCjCJvBsHEcxKhvINm2NlzcIg",
  authDomain: "kknofanzu.firebaseapp.com",
  databaseURL: "https://kknofanzu-default-rtdb.firebaseio.com",
  projectId: "kknofanzu",
  storageBucket: "kknofanzu.firebasestorage.app",
  messagingSenderId: "593606661982",
  appId: "1:593606661982:web:9cdc5630a205202db261cf",
  measurementId: "G-42HBVR5YXL"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
