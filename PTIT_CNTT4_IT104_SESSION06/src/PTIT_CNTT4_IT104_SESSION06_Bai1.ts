// abstact class Shape
abstract class Shape{
    constructor(protected name:string){}
        getName =():string=>this.name;
        abstract getSize():void
    }
 // class Retangle thua ke shape
 class Rectangle extends Shape{
    constructor(name:string,private width:number,private heigth:number){
        super(name);
    }
    getSize(): void {
        console.log(`Chieu rong: ${this.width},Chieu cao: ${this.heigth}`);
        
    };
 }
 const rect = new Rectangle("Hinh chu nhat",10,5);
 console.log(`Ten Hinh:${rect.getName()}`);
 rect.getSize();
 