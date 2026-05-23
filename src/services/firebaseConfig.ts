import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAz-8GIB95jWER9N0H9ojUVTUn9EQLTUzU",
  authDomain: "species-app-760ae.firebaseapp.com",
  projectId: "species-app-760ae",
  storageBucket: "species-app-760ae.firebasestorage.app",
  messagingSenderId: "258573850055",
  appId: "1:258573850055:web:0e02e5bd190abc1713b5e2",
  databaseURL: "https://species-app-760ae-default-rtdb.firebaseio.com/",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const storage = getStorage(app);
