let myLibrary = [];
const newBtn = document.getElementById("new-book-btn");
const closeBtn = document.querySelector("dialog span");
const dialog = document.querySelector("dialog");
const newBookForm = document.getElementById("new-book-form");
const container = document.getElementById("library-container");

class Book {
  constructor(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
  }

  toggleRead() {
    this.read = !this.read;
  }
}

const addBook = (title, author, pages, read) => {
    let book = new Book(title, author, pages, read); 
    myLibrary.push(book);
    displayLibrary();
}

const displayLibrary = () => {
    container.innerHTML = '';
    myLibrary.forEach(book => appendBookToLibrary(book));
}

const appendBookToLibrary = (book) => {
    const card = document.createElement("div");
    card.classList.add("book");
    card.dataset.bookId = book.id;
    // Decide which class to use
    const readClass = book.read ? "read" : "not-read";
    card.innerHTML = `
        <div class=book-container>
            <svg class="delete-btn" aria-label="Delete Book" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path d="M5.5 5.5a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5zm3 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5z"/>
                <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1 0-2H6.5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1H14a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3a.5.5 0 0 0-.5.5V4h12v-.5a.5.5 0 0 0-.5-.5h-11z"/>
            </svg>
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Pages: ${book.pages}</p>
        </div>
        <h4 class='toggle-read ${readClass}'>${book.read ? 'Read' : 'Not Read'}</h4>
    `;
    container.appendChild(card);    
}

container.addEventListener("click", (e) => {
    const parentDiv = e.target.closest(".book");
    const bookId = parentDiv.dataset.bookId;

    if (e.target.matches(".delete-btn")) handleDelete(bookId);
    if (e.target.matches(".toggle-read")) handleToggleRead(parentDiv, bookId);
});

function handleDelete(id) {
  myLibrary = myLibrary.filter(book => book.id !== id);
  displayLibrary();
};

function handleToggleRead(parentDiv, id) {
  const book = myLibrary.find(book => book.id === id);
  if (book) book.toggleRead();
  const h4 = parentDiv.querySelector(".toggle-read");
  h4.textContent = book.read ? "Read" : "Not Read"; 
  h4.classList.toggle("read", book.read);
  h4.classList.toggle("not-read", !book.read);
};

// For the dialog
newBtn.addEventListener("click", () => {
    dialog.showModal();
});

closeBtn.addEventListener("click", () => {
    dialog.close();
});

newBookForm.addEventListener("submit", (event) => {
    event.preventDefault(); // prevents the form from submitting to the server 
    const {title, author, pages, read} = Object.fromEntries(new FormData(event.target)); 
    addBook(title, author, pages, read === "on");
    dialog.close();
    event.target.reset();
});

addBook("The Secret Twin", "Freida McFadden", 320, true);
addBook("Love Me Not", "Freida McFadden", 280, false);
addBook("Twisted Lies", "Freida McFadden", 350, true);
addBook("The Wrong Child", "Freida McFadden", 300, true);
addBook("Maid For Murder", "Freida McFadden", 270, false);
addBook("Twist of Fate", "Freida McFadden", 310, true);
addBook("The Babysitter", "Freida McFadden", 290, false);
addBook("Secrets She Kept", "Freida McFadden", 330, true);
addBook("The Substitute", "Freida McFadden", 300, true);
addBook("Twisted Justice", "Freida McFadden", 320, false);
addBook("Dark Deception", "Linda Howard", 360, true);
addBook("Silent Scream", "Linda Castillo", 340, false);
addBook("Deadly Lies", "Harlan Coben", 310, false);
addBook("The Final Victim", "Kendra Elliot", 330, true);
addBook("A Stranger in the House", "Shalini Boland", 320, true);
addBook("Her Last Goodbye", "Karen Rose", 350, true);
addBook("The Perfect Stranger", "Lisa Regan", 340, false);
addBook("The Night Visitor", "Carolyn Arnold", 300, false);
addBook("Close to Home", "Lisa Jackson", 360, true);
addBook("Before She Dies", "Lisa Jackson", 350, true);
addBook("Harry Potter", "Mac O'neile", 350, true);