
import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyA8tvOPzPsZdSts7EaUTXzVmZmiq_4DG2E",
  authDomain: "ronzogastos.firebaseapp.com",
  projectId: "ronzogastos",
  storageBucket: "ronzogastos.firebasestorage.app",
  messagingSenderId: "1083224712691",
  appId: "1:1083224712691:web:3e9acc83a10808de869e86"
};

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)
export default app