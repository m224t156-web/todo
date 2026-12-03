import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  getAuth,
  signInWithPopup,
  signOut,
} from 'firebase/auth';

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
const auth = getAuth(app);

const emailSpan = document.querySelector('#email');
const signOutDiv = document.querySelector('#sign-out');
const signInButton = document.getElementById('sign-in-button');
const signOutButton = document.getElementById('sign-out-button');

onAuthStateChanged(auth, (user) => {
  if (user != null) {
    console.log('サインイン', user.email);
    signOutDiv.classList.remove('hidden');
    signInButton.classList.add('hidden');
    emailSpan.textContent = user.email;
  } else {
    console.log('サインアウト');
    signOutDiv.classList.add('hidden');
    signInButton.classList.remove('hidden');
  }
});

signInButton.onclick = () => {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
    .then(() => {
      console.log('サインイン成功');
    })
    .catch((error) => {
      console.log('エラー', error.code);
    });
};
signOutButton.onclick = () => {
  signOut(auth);
};
