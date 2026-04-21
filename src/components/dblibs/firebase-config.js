import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth, GoogleAuthProvider } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { connectStorageEmulator, getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAGrzql8I9t9OfhESlBAwA2Jh1S7MOxj_c",
  authDomain: "testyappayappadoo.firebaseapp.com",
  projectId: "testyappayappadoo",
  storageBucket: "testyappayappadoo.firebasestorage.app",
  messagingSenderId: "357937408509",
  appId: "1:357937408509:web:5f877b227b75eb7bf79194"
};

const app = initializeApp(firebaseConfig);
let emulatorsConnected = false;

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

const shouldUseEmulators =
  process.env.NODE_ENV !== 'test' && (
    process.env.REACT_APP_USE_FIREBASE_EMULATORS === 'true' ||
    (typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1'
    ))
  );

if (shouldUseEmulators && !emulatorsConnected) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  connectStorageEmulator(storage, '127.0.0.1', 9199);
  emulatorsConnected = true;
}

export { app };
export { auth };
export { shouldUseEmulators as isUsingFirebaseEmulators };
export const provider = new GoogleAuthProvider();
export { db };
export { storage };