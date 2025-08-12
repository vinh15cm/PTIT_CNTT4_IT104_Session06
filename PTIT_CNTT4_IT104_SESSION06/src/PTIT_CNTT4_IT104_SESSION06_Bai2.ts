// dinh nghia abstract job
abstract class Job{
    protected type : string;
    constructor(type:string){
        this.type=type
    }
    printType():void{
        console.log(`Loai cong viec :${this.type}`);
    }
    abstract calculateSalary():number
}
// lop parttimejob ke thua job
class ParttimeJob extends Job{
  private workingHour:number;
  constructor(workingHour:number){
    super("Part-time");
    this.workingHour=workingHour;
  }
  calculateSalary(): number {
      return 30000 * this.workingHour
  }
}
// lop fulltimejob thua ke job
class FulltimeJob extends Job{
    constructor(){
        super("Full-time");
    }
    calculateSalary(): number {
        return 10_000_000;
    }
}
const parttime = new ParttimeJob(80);
const fulltime = new FulltimeJob();
parttime.printType()
console.log(`Luong :${parttime.calculateSalary().toLocaleString()}VND`);
fulltime.printType();
console.log(`Luong:${fulltime.calculateSalary().toLocaleString()}VND`);

