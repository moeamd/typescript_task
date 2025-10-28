
// Task 1
class User {
  name: string;
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  getDetails(): string {
    return `Name: ${this.name}, Email: ${this.email}`;
  }

  updateEmail(newEmail: string): void {
    this.email = newEmail;
  }
}
// Demonstration
const user1 = new User("Mohamed Emad", "moemad504@gmail.com");
console.log(user1.getDetails());

user1.updateEmail("moemad504@gmail.com");
console.log(user1.getDetails());
// Task 2
class Counter {
  counter: number;

  constructor() {
    this.counter = 0;
  }

  increase(): void {
    this.counter++;
    this.updateDOM();
  }

  decrease(): void {
    this.counter--;
    this.updateDOM();
  }

  reset(): void {
    this.counter = 0;
    this.updateDOM();
  }

  updateDOM(): void {
    const counterDisplay = document.getElementById("counter-value");
    if (counterDisplay) {
      counterDisplay.textContent = this.counter.toString();
    }
  }
}
const counterApp = new Counter();
document.addEventListener("DOMContentLoaded", () => {
  const increaseBtn = document.getElementById("increase");
  const decreaseBtn = document.getElementById("decrease");
  const resetBtn = document.getElementById("reset");

  if (increaseBtn) increaseBtn.addEventListener("click", () => counterApp.increase());
  if (decreaseBtn) decreaseBtn.addEventListener("click", () => counterApp.decrease());
  if (resetBtn) resetBtn.addEventListener("click", () => counterApp.reset());

  counterApp.updateDOM();
});

// Task 3:
interface Book {
  id: number;
  title: string;
  author: string;
}

class Library {
  private books: Book[] = [];

  addBook(book: Book): void {
    this.books.push(book);
  }

  removeBookById(id: number): void {
    this.books = this.books.filter(book => book.id !== id);
  }

  displayBooks(): void {
    if (this.books.length === 0) {
      console.log("No books available in the library.");
      return;
    }
    console.log("Library Books:");
    this.books.forEach(book => {
      console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}`);
    });
  }
}

const myLibrary = new Library();

myLibrary.addBook({ id: 1, title: "Clean Code", author: "Robert C. Martin" });
myLibrary.addBook({ id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" });

myLibrary.displayBooks();

myLibrary.removeBookById(1);
myLibrary.displayBooks();
