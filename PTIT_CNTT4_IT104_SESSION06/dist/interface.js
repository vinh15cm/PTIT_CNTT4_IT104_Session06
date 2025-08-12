"use strict";
const book = {
    bookId: 1,
    bookName: "hoa vang",
};
class A {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    getInfo() {
        return `Thong tin san pham :Ten :${this.name}, gia :${this.price}`;
    }
}
