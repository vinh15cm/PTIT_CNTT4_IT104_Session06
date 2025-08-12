"use strict";
// lop vehicle implements chan
class Vehicle {
    constructor() {
        this.speed = 0;
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`thang toc :+${amount} km/h.Toc do hien tai :${this.speed}km/h`);
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount); // ko cho toc do <0
        console.log(`Giam toc -${amount} km/h.Toc do hien tai :${this.speed}km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Dung xe.Toc do hien tai :${this.speed} km/h`);
    }
}
const myVehicle = new Vehicle();
myVehicle.speedUp(20);
myVehicle.speedUp(15);
myVehicle.slowDown(10);
myVehicle.stop();
