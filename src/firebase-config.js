import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCLBjCQl0idJlv7RFQkw4aLxQrOm7tek8w",
  authDomain: "bridge-projects.firebaseapp.com",
  projectId: "bridge-projects",
  storageBucket: "bridge-projects.firebasestorage.app",
  messagingSenderId: "907181683249",
  appId: "1:907181683249:web:05c1cdc9c5dc654bc5db10"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

