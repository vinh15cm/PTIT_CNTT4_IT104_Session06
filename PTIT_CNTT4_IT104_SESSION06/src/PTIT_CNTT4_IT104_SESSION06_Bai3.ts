/**
 * I, Sự khác biêt 
 * 1,Abstract Method
 * - không co thân hàm(chỉ khai báo , không viết code xử lí )
 * - chỉ được khai báo trong abstract class
 * - lớp con bắt buộc phải ghi đè
 * -định nghĩa hành vi chun nhưng chưa biết cụ thể xử lí
 * - không thể khởi tạo đói tượng từ abstract class chứa nó
 * 2,methoad
 * - có thân hàn , luôn chứa phần xửa lí
 * - có thể khai báo trong bất kì class nào(absteact hoặc thường)
 * - lớp con có thể ghi đè hoặc không
 * - xác định và triển khai luôn chức năng
 * - có thể khởi tạ đối tượng nếu class không phải abstract
 * II, sử dụng
 * 1,Abstract method
 * dùng khi muốn các lớp con phải tự định nghĩa lại các hành vi cụ thể
 * 2,method thường
 * dùng khi đa biết cách xử lí chung , hoặc muốn chia sẻ logic cho nhiều 
 * lớp con mà không cần ép buộc ghi đè
 */
// ví dụ minh họa
// abstact class
abstract class Shape1{
    constructor(public name :string){}
    // abstact method : khong than ham
    abstract getArea():number;
    // normal method : co than ham
    getName():string{
        return this.name;
    }
}
// lop con bat buoc implement getArea()
class Rectangle1 extends Shape1{
    constructor(name:string,public width:number,public height:number){
        super(name);
    }
    getArea(): number {
        return this.width * this.height;
    }
}
// lop con bat buoc implement getArea()
class Circle extends Shape1{
    constructor(name:string,public radius:number){
        super(name);
    }
    getArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}
const rect1 = new Rectangle1("hinh chu nhat",5,10);
console.log(rect.getName(),"co dien tich:",rect1.getArea());
const circle = new Circle("Hinh tron",3);
console.log(circle.getName(),"co dien tich:",circle.getArea());


