import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: 'AIzaSyA9WOdn-mGoEym20YRJZvTjRiA2nDabGco',
  authDomain: 'seika-cc-4q-013.firebaseapp.com',
  projectId: 'seika-cc-4q-013',
  storageBucket: 'seika-cc-4q-013.firebasestorage.app',
  messagingSenderId: '1006497200104',
  appId: '1:1006497200104:web:ef727baed9a6832a40565d',
  measurementId: 'G-X82C7TERCJ',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);