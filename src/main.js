// import './style.css';
// import { collection, getDocs } from 'firebase/firestore';
// import { db } from './firebase.js';

// const collectionNameInput = document.getElementById('collectionName');
// const fetchBtn = document.getElementById('fetchBtn');
// const userList = document.getElementById('userList');

// // ラベル + 読み取り専用の入力欄 を1組作る
// function createField(labelText, value) {
//   const field = document.createElement('div');
//   field.className = 'field';

//   const label = document.createElement('label');
//   label.textContent = labelText;

//   const input = document.createElement('input');
//   input.type = 'text';
//   input.value = value;
//   input.readOnly = true;

//   field.append(label, input);
//   return field;
// }

// // 1ドキュメント分のブロック（名前 + 年齢）を作る
// function createUserBlock(data) {
//   const section = document.createElement('section');
//   section.className = 'user';
//   section.append(
//     createField('名前', data.name ?? ''),
//     createField('年齢', data.age ?? '')
//   );
//   return section;
// }

// async function fetchUsers() {
//   const collectionName = collectionNameInput.value.trim();
//   userList.replaceChildren(); // 前回の表示を消す
//   if (!collectionName) return;

//   try {
//     const querySnapshot = await getDocs(collection(db, collectionName));

//     if (querySnapshot.empty) {
//       console.log('ドキュメントが存在しません');
//       return;
//     }

//     for (const docSnapshot of querySnapshot.docs) {
//       userList.append(createUserBlock(docSnapshot.data()));
//     }
//   } catch (error) {
//     console.log('エラー', error);
//   }
// }

// fetchBtn.addEventListener('click', fetchUsers);

import { doc, setDoc } from 'firebase/firestore';
import { db } from './firebase.js';

const userDocRef = doc(db, 'users', 'user-3');
const userData = {
  name: 'テストユーザ3',
  age: 22,
};
await setDoc(userDocRef, userData);