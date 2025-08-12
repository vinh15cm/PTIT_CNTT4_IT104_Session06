"use strict";
// tao abstract class animal
class Animal {
    constructor(name, age, category) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound() {
        return ``;
    }
    getDetail() {
        return ``;
    }
    move() {
        return ``;
    }
    feed() {
        return ``;
    }
}
// tao cac class con ke thua animal
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, furColor);
        this.name = name;
        this.age = age;
        this.furColor = furColor;
    }
    move() {
        return `Phuong thuc di chuyen cua dong vat co vu`;
    }
    getFurColor() {
        // lay mau long dong vat co vu
        return ` mau long cua loai ${this.name} la :${this.furColor}`;
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, wingSpan);
        this.name = name;
        this.age = age;
        this.wingSpan = wingSpan;
    }
    move() {
        return `Phuong thuc di chuyen cua chim`;
    }
    getWingSpan() {
        // lay thong tin sai canh loai chim
        return `sai canh cua loai :${this.name} la :${this.wingSpan}`;
    }
}
class Retile extends Animal {
    constructor(name, age, venomous) {
        super(name, age, venomous);
        this.name = name;
        this.age = age;
        this.venomous = venomous;
    }
    move() {
        return `Phuong thuc di chuyen cua bo sat`;
    }
}
// tinh da dinh cung 1 phuong thuc nhung cach trien khai khac nhau
const animal = [
    new Bird("Bird", 2, 5),
    new Retile("Ran", 2, true),
    new Mammal("Blue", 2, "Mau xanh")
];
// goi phuong thuc
animal.forEach(item => {
    console.log(item.move());
});
// in thong tin mau long cua loai
const new_animal = new Mammal("con lon", 1, "mau trang");
console.log(new_animal.getFurColor());
