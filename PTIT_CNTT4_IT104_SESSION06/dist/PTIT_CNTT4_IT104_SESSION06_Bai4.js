"use strict";
// lop circle
class Circle1 {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * Math.pow(this.radius, 2);
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
// lop rectangle
class Rectangle2 {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width * this.height);
    }
}
const circle1 = new Circle1(5);
console.log("Hinh tron");
console.log(" - Dien Tich:", circle1.calculateArea().toFixed(2));
console.log(" - Chu vi:", circle1.calculatePerimeter().toFixed(2));
const rectangle2 = new Rectangle2(4, 6);
console.log("\n hinh chua nhat:");
console.log(" - Dien tich:", rectangle2.calculateArea());
console.log(" - Chu vi:", rectangle2.calculatePerimeter());
