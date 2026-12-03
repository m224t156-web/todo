import { doc, updateDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase.js";

document.getElementById("user-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const age = Number(document.getElementById("age").value);

  // IDをドキュメントIDにして users/{id} に保存する
  const ref = doc(db, "users", id);
  const data = { name, age };

  try {
    await updateDoc(ref, data);
    alert(`${id} を更新しました`);
  } catch (err) {
    if (err.code === "not-found") {
      // updateDocは存在しないドキュメントには使えないので、新規作成する
      await setDoc(ref, data);
      alert(`${id} を新規追加しました`);
    } else {
      console.error(err);
      alert("保存に失敗しました: " + err.message);
    }
  }
});