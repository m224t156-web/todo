import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import './style.css';

const formSignOut = document.getElementById('form-sign-out');
const inputEmail = document.getElementById('email');
formSignOut.onsubmit = (event) => {
  event.preventDefault();
  signOut(auth);
};

onAuthStateChanged(auth, (user) => {
  if (user != null) {
    console.log('サインイン');
    inputEmail.value = user.email;
  } else {
    console.log('サインアウト');
    window.location.assign('index.html');
  }
});
