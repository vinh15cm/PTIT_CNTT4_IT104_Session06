// interface geomentry
interface Geomentry{
    calculateArea():number;
    calculatePerimeter():number;
}
// lop circle
class Circle1 implements Geomentry{
    private radius: number;
    constructor (radius:number){
        this.radius=radius
    }
    calculateArea(): number {
        return Math.PI * this.radius **2
    }
    calculatePerimeter(): number {
        return 2* Math.PI * this.radius
    }
}
// lop rectangle
class Rectangle2 implements Geomentry{
    private width:number;
    private height:number;
    constructor(width:number,height:number){
        this.width=width;
        this.height=height;
    }
    calculateArea(): number {
        return this.width * this.height
    }
    calculatePerimeter(): number {
        return 2 * (this.width*this.height)
    }
}
const circle1 = new Circle1(5);
console.log("Hinh tron");
console.log(" - Dien Tich:",circle1.calculateArea().toFixed(2));
console.log(" - Chu vi:",circle1.calculatePerimeter().toFixed(2));

const rectangle2 = new Rectangle2(4,6);
console.log("\n hinh chua nhat:");
console.log(" - Dien tich:",rectangle2.calculateArea());
console.log(" - Chu vi:",rectangle2.calculatePerimeter());






