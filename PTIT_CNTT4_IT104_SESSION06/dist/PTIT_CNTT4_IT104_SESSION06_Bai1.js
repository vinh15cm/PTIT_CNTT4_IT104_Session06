"use strict";
// abstact class Shape
class Shape {
    constructor(name) {
        this.name = name;
        this.getName = () => this.name;
    }
}
// class Retangle thua ke shape
class Rectangle extends Shape {
    constructor(name, width, heigth) {
        super(name);
        this.width = width;
        this.heigth = heigth;
    }
    getSize() {
        console.log(`Chieu rong: ${this.width},Chieu cao: ${this.heigth}`);
    }
    ;
}
const rect = new Rectangle("Hinh chu nhat", 10, 5);
console.log(`Ten Hinh:${rect.getName()}`);
rect.getSize();
