// inter face animal
interface IAnimal{
    // thuoc tinh
   name:string,
   age:number,
   category:string|number|boolean,
   // phuong thuc
   sound():string,
   getDetail():string,
   move():string,
   feed():string,
}

// tao abstract class animal
abstract class Animal implements IAnimal{
    name: string;
    age: number;
    category: string|number|boolean;
    constructor(name:string,age:number,category:string|number|boolean){
        this.name=name;
        this.age=age;
        this.category=category
    }
    sound(): string {
        return``
    }
    getDetail(): string {
        return``
    }
    move(): string {
        return``
    }
    feed(): string {
        return``
    }
}
// tao cac class con ke thua animal
class Mammal extends Animal{
    furColor:string;
    constructor(name:string,age:number,furColor:string){
        super(name,age,furColor);
        this.name=name;
        this.age=age;
        this.furColor=furColor
    }
    move(): string {
        return`Phuong thuc di chuyen cua dong vat co vu`
    }
    getFurColor():string{
        // lay mau long dong vat co vu
        return ` mau long cua loai ${this.name} la :${this.furColor}`
    }
}
class Bird extends Animal{
    wingSpan:number;
    constructor(name:string,age:number,wingSpan:number){
        super(name,age,wingSpan);
        this.name=name;
        this.age=age;
        this.wingSpan=wingSpan
    }
    move(): string {
        return`Phuong thuc di chuyen cua chim`
    }
    getWingSpan():string{
        // lay thong tin sai canh loai chim
        return `sai canh cua loai :${this.name} la :${this.wingSpan}`
    }
}
class Retile extends Animal{
    venomous:boolean;
    constructor(name:string,age:number,venomous:boolean){
        super(name,age,venomous);
        this.name=name;
        this.age=age;
        this.venomous=venomous
    }
    move(): string {
        return`Phuong thuc di chuyen cua bo sat`
    }
}
// tinh da dinh cung 1 phuong thuc nhung cach trien khai khac nhau
const animal:Animal[]=[
    new Bird("Bird",2,5),
    new Retile("Ran",2,true),
    new Mammal("Blue",2,"Mau xanh")
]
// goi phuong thuc
animal.forEach(item=>{
    console.log(item.move());
})
// in thong tin mau long cua loai
const new_animal = new Mammal("con lon",1,"mau trang");
console.log(new_animal.getFurColor());

