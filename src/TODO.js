

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth';
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from './firebase.js';

/* =========================================================
   ログイン画面（index.html）
   ========================================================= */
function initLogin() {
  const form = document.getElementById('login-form');
  const errorEl = document.getElementById('error');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorEl.textContent = '';

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      location.href = './TODO.html';
    } catch (err) {
      console.error(err);
      errorEl.textContent = `ログインに失敗しました (${err.code})`;
    }
  });
}

/* =========================================================
   TODO画面（TODO.html）
   ========================================================= */
function initTodo() {
  const emailEl = document.getElementById('user-email');
  const signOutBtn = document.getElementById('sign-out');
  const addForm = document.getElementById('add-form');
  const newTodoInput = document.getElementById('new-todo');
  const listEl = document.getElementById('todo-list');
  const messageEl = document.getElementById('message');
  const tabs = document.querySelectorAll('.tab');

  let currentUser = null;
  let todos = [];
  let filter = 'all'; // 'all' | 'active' | 'completed'

  // ログイン状態の監視（未ログインならログイン画面へ）
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      location.href = './index.html';
      return;
    }
    currentUser = user;
    emailEl.textContent = user.email;
    subscribeTodos(user.uid);
  });

  // Firestoreの購読（自分のTODOだけ）
  function subscribeTodos(uid) {
    const q = query(collection(db, 'todos'), where('uid', '==', uid));

    onSnapshot(
      q,
      (snapshot) => {
        todos = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        todos.sort((a, b) => toMillis(a) - toMillis(b));
        render();
      },
      (err) => {
        console.error(err);
        messageEl.textContent = `TODOの読み込みに失敗しました (${err.code})`;
      }
    );
  }

  // 保存直後は createdAt が null なので現在時刻で代用
  function toMillis(todo) {
    return todo.createdAt ? todo.createdAt.toMillis() : Date.now();
  }

  // 画面の描画
  function render() {
    listEl.innerHTML = '';

    const visible = todos.filter((todo) => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });

    visible.forEach((todo) => {
      const li = document.createElement('li');
      li.className = 'todo-item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = todo.completed;
      checkbox.addEventListener('change', () => {
        updateDoc(doc(db, 'todos', todo.id), { completed: checkbox.checked });
      });

      const titleInput = document.createElement('input');
      titleInput.type = 'text';
      titleInput.className = 'todo-title';
      titleInput.value = todo.title;
      titleInput.addEventListener('change', () => {
        const title = titleInput.value.trim();
        if (title === '') {
          titleInput.value = todo.title; // 空にはさせない
          return;
        }
        updateDoc(doc(db, 'todos', todo.id), { title });
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'delete';
      deleteBtn.textContent = 'x';
      deleteBtn.addEventListener('click', () => {
        deleteDoc(doc(db, 'todos', todo.id));
      });

      li.append(checkbox, titleInput, deleteBtn);
      listEl.appendChild(li);
    });
  }

  // 追加
  addForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = newTodoInput.value.trim();
    if (title === '' || !currentUser) return;

    newTodoInput.value = '';
    try {
      await addDoc(collection(db, 'todos'), {
        uid: currentUser.uid,
        title,
        completed: false,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.error(err);
      messageEl.textContent = `追加に失敗しました (${err.code})`;
    }
  });

  // 全て / 未完了 / 完了 の切り替え
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filter = tab.dataset.filter;
      tabs.forEach((t) => t.classList.toggle('active', t === tab));
      render();
    });
  });

  // サインアウト
  signOutBtn.addEventListener('click', async () => {
    await signOut(auth);
    location.href = './index.html';
  });
}

/* =========================================================
   どちらの画面か判定して、必要な方だけ動かす
   ========================================================= */
if (document.getElementById('login-form')) initLogin();
if (document.getElementById('todo-list')) initTodo();
