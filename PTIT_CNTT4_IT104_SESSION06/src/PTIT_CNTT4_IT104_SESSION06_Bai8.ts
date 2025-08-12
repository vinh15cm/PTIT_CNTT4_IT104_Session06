class Book1 {
    constructor(
        public id: number,
        public title: string,
        public author: string,
        public stock: number,
        public status: string
    ) {}
}

class Member {
    constructor(
        public id: number,
        public name: string,
        public contact: string,
        public lendedBooks: LendedBook[],
        public status: string
    ) {}
}

class LendedBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: string
    ) {}
}

class Library {
    books: Book1[] = [];
    members: Member[] = [];

    // Them sach vao thu vien
    addBook(book: Book1) {
        this.books.push(book);
        console.log(`Da them sach: ${book.title}`);
    }

    // Hien thi tat ca sach trong thu vien
    showBooks() {
        console.log("Danh sach sach trong thu vien:");
        this.books.forEach((book) => {
            console.log(
                `ID: ${book.id}, Tieu de: ${book.title}, Tac gia: ${book.author}, So luong: ${book.stock}, Tinh trang: ${book.status}`
            );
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
