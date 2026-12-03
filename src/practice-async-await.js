// import { collection, getDoc, getDocs } from 'firebase/firestore';
// import { db } from './firebase';

// async function getAuthorData() {
//   const authorsCollectionRef = collection(db, 'authors');
//   const authorsQuerySnapshot = await getDocs(authorsCollectionRef);
//   for (const authorDocSnapshot of authorsQuerySnapshot.docs) {
//     const author = authorDocSnapshot.data();

//     const divAuthor = document.createElement('div');
//     divAuthor.classList.add('author');
//     const spanAuthorName = document.createElement('span');
//     spanAuthorName.textContent = author.name;
//     divAuthor.appendChild(spanAuthorName);

//     for (const bookDocRef of author.books) {
//       const bookDocSnapshot = await getDoc(bookDocRef);
//       const book = bookDocSnapshot.data();
//       const liBook = document.createElement('li');
//       liBook.textContent = book.name + '(' + book.year + ')';
//       // liBook.textContent = `${book.name} (${book.year})`;

//       divAuthor.appendChild(liBook);
//       console.log(book);
//     }
//     console.log(author);

//     document.body.appendChild(divAuthor);
//   }
// }

// getAuthorData();


