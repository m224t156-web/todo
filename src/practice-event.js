import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase.js';
 
const messagesEl = document.getElementById('messages');
const form = document.getElementById('form');
const input = document.getElementById('input');
 
const messagesCollectionRef = collection(db, 'messages');
 
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
 
  try {
    await addDoc(messagesCollectionRef, {
      text,
      createdAt: serverTimestamp(),
    });
    input.value = '';
    input.focus();
  } catch (error) {
    console.log('送信エラー', error);
  }
});
 
const messagesQuery = query(messagesCollectionRef, orderBy('createdAt'));
onSnapshot(
  messagesQuery,
  (querySnapshot) => {
    messagesEl.innerHTML = '';
    for (const messageDoc of querySnapshot.docs) {
      const div = document.createElement('div');
      div.className = 'message';
      div.textContent = messageDoc.data().text;
      messagesEl.appendChild(div);
    }
    messagesEl.scrollTop = messagesEl.scrollHeight;
  },
  (error) => {
    console.log('エラーが発生しました', error);
  },
);