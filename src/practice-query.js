import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "./firebase.js";

const groceriesRef = collection(db, "groceries");
const countElement = document.getElementById("count");
const listElement = document.getElementById("grocery-list");

// 渡された query（検索条件）でデータを取得して、表に表示する
async function showGroceries(q) {
  try {
    const snapshot = await getDocs(q);

    // 件数を表示する
    countElement.textContent = `全${snapshot.size}件`;

    // 前回の表示を消す
    listElement.innerHTML = "";

    snapshot.forEach((docSnap) => {
      const grocery = docSnap.data();

      const tr = document.createElement("tr");
      for (const value of [grocery.name, grocery.price, grocery.quantity]) {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      }
      listElement.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    alert("データの取得に失敗しました: " + err.message);
  }
}

// 値段が安い順
document.getElementById("sort-price-asc").addEventListener("click", () => {
  showGroceries(query(groceriesRef, orderBy("price", "asc")));
});

// 値段が高い順
document.getElementById("sort-price-desc").addEventListener("click", () => {
  showGroceries(query(groceriesRef, orderBy("price", "desc")));
});

// 個数が多い順トップ3
document.getElementById("top3-quantity").addEventListener("click", () => {
  showGroceries(query(groceriesRef, orderBy("quantity", "desc"), limit(3)));
});

// ページを開いたときは、値段が安い順で全件表示する
showGroceries(query(groceriesRef, orderBy("price", "asc")));