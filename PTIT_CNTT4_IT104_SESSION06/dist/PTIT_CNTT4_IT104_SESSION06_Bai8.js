"use strict";
class Book1 {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    constructor(id, name, contact, lendedBooks, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks;
        this.status = status;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    // Them sach vao thu vien
    addBook(book) {
        this.books.push(book);
        console.log(`Da them sach: ${book.title}`);
    }
    // Hien thi tat ca sach trong thu vien
    showBooks() {
        console.log("Danh sach sach trong thu vien:");
        this.books.forEach((book) => {
            console.log(`ID: ${book.id}, Tieu de: ${book.title}, Tac gia: ${book.author}, So luong: ${book.stock}, Tinh trang: ${book.status}`);
        });
    }
}
// Tao thu vien
const myLibrary = new Library();
// Tao sach
const book3 = new Book1(1, "Dac Nhan Tam", "Dale Carnegie", 5, "Co san");
const book2 = new Book1(2, "Nha Gia Kim", "Paulo Coelho", 3, "Co san");
// Them sach vao thu vien
myLibrary.addBook(book3);
myLibrary.addBook(book2);
// Hien thi sach
myLibrary.showBooks();
