// interface changeSpeed
interface ChangeSpeed{
    speedUp(amount:number):void;
    slowDown(amount:number):void;
    stop():void;
}
// lop vehicle implements chan
class Vehicle implements ChangeSpeed{
    private speed:number=0;

    speedUp(amount:number):void{
        this.speed += amount;
        console.log(`thang toc :+${amount} km/h.Toc do hien tai :${this.speed}km/h`);
    }
    slowDown(amount:number):void{
        this.speed= Math.max(0,this.speed - amount); // ko cho toc do <0
        console.log(`Giam toc -${amount} km/h.Toc do hien tai :${this.speed}km/h`);
        
    }
    stop():void{
        this.speed =0;
        console.log(`Dung xe.Toc do hien tai :${this.speed} km/h`);
        
    }
}
const myVehicle = new Vehicle();
myVehicle.speedUp(20);
myVehicle.speedUp(15);
myVehicle.slowDown(10);
myVehicle.stop()