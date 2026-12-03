import { db } from './firebase.js';
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';

const itemsRef = collection(db, 'items');

const form = document.getElementById('add-form');
const input = document.getElementById('memo-input');
const list = document.getElementById('memo-list');

async function fetchItems() {
  const q = query(itemsRef, orderBy('createdAt', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

function render(items) {
  list.innerHTML = '';

  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'memo-list__item';

    const text = document.createElement('span');
    text.className = 'memo-list__text';
    text.textContent = item.text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'memo-list__delete';
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => handleDelete(item.id));

    li.append(text, deleteButton);
    list.appendChild(li);
  });
}

async function refresh() {
  try {
    render(await fetchItems());
  } catch (error) {
    console.error('取得に失敗しました:', error);
  }
}

async function handleAdd(event) {
  event.preventDefault();

  const text = input.value.trim();
  if (text === '') return;

  try {
    await addDoc(itemsRef, {
      text,
      createdAt: serverTimestamp(),
    });
    await refresh();
  } catch (error) {
    console.error('追加に失敗しました:', error);
  }
}

async function handleDelete(id) {
  try {
    await deleteDoc(doc(db, 'items', id));
    await refresh();
  } catch (error) {
    console.error('削除に失敗しました:', error);
  }
}

form.addEventListener('submit', handleAdd);
refresh();