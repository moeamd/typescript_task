// Task 1
var User = /** @class */ (function () {
    function User(name, email) {
        this.name = name;
        this.email = email;
    }
    User.prototype.getDetails = function () {
        return "Name: ".concat(this.name, ", Email: ").concat(this.email);
    };
    User.prototype.updateEmail = function (newEmail) {
        this.email = newEmail;
    };
    return User;
}());
// Demonstration
var user1 = new User("Mohamed Emad", "moemad504@gmail.com");
console.log(user1.getDetails());
user1.updateEmail("moemad504@gmail.com");
console.log(user1.getDetails());
// Task 2
var Counter = /** @class */ (function () {
    function Counter() {
        this.counter = 0;
    }
    Counter.prototype.increase = function () {
        this.counter++;
        this.updateDOM();
    };
    Counter.prototype.decrease = function () {
        this.counter--;
        this.updateDOM();
    };
    Counter.prototype.reset = function () {
        this.counter = 0;
        this.updateDOM();
    };
    Counter.prototype.updateDOM = function () {
        var counterDisplay = document.getElementById("counter-value");
        if (counterDisplay) {
            counterDisplay.textContent = this.counter.toString();
        }
    };
    return Counter;
}());
var counterApp = new Counter();
document.addEventListener("DOMContentLoaded", function () {
    var increaseBtn = document.getElementById("increase");
    var decreaseBtn = document.getElementById("decrease");
    var resetBtn = document.getElementById("reset");
    if (increaseBtn)
        increaseBtn.addEventListener("click", function () { return counterApp.increase(); });
    if (decreaseBtn)
        decreaseBtn.addEventListener("click", function () { return counterApp.decrease(); });
    if (resetBtn)
        resetBtn.addEventListener("click", function () { return counterApp.reset(); });
    counterApp.updateDOM();
});
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.removeBookById = function (id) {
        this.books = this.books.filter(function (book) { return book.id !== id; });
    };
    Library.prototype.displayBooks = function () {
        if (this.books.length === 0) {
            console.log("No books available in the library.");
            return;
        }
        console.log("Library Books:");
        this.books.forEach(function (book) {
            console.log("ID: ".concat(book.id, ", Title: ").concat(book.title, ", Author: ").concat(book.author));
        });
    };
    return Library;
}());
var myLibrary = new Library();
myLibrary.addBook({ id: 1, title: "Clean Code", author: "Robert C. Martin" });
myLibrary.addBook({ id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" });
myLibrary.displayBooks();
myLibrary.removeBookById(1);
myLibrary.displayBooks();
