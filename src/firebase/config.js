import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBkg0kXc0_B0qLnwMojAyfcWE6l-5GnQxQ",
  authDomain: "findstad.firebaseapp.com",
  projectId: "findstad",
  storageBucket: "findstad.firebasestorage.app",
  messagingSenderId: "844954142423",
  appId: "1:844954142423:web:9c972201eb8ae9dd895292",
  measurementId: "G-C4WLHX2R8J"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); 
export const storage = getStorage(app);