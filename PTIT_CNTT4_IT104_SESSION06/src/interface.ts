// giong nhu ban hop dong va cac class khac khi trien khai phai tuan theo
interface Product{
    name:string;
    price:number;
    getInfo():string;
}
interface Book{
    bookId:number;
    bookName?:string;
}
const book:Book={
    bookId:1,
    bookName:"hoa vang",
}
class A implements Product{
    name: string;
    price: number;
    constructor(name:string,price:number){
        this.name=name;
        this.price=price;
    }
    getInfo(): string {
        return `Thong tin san pham :Ten :${this.name}, gia :${this.price}`
    }
}