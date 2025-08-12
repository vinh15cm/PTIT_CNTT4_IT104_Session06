"use strict";
// dinh nghia abstract job
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loai cong viec :${this.type}`);
    }
}
// lop parttimejob ke thua job
class ParttimeJob extends Job {
    constructor(workingHour) {
        super("Part-time");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
// lop fulltimejob thua ke job
class FulltimeJob extends Job {
    constructor() {
        super("Full-time");
    }
    calculateSalary() {
        return 10000000;
    }
}
const parttime = new ParttimeJob(80);
const fulltime = new FulltimeJob();
parttime.printType();
console.log(`Luong :${parttime.calculateSalary().toLocaleString()}VND`);
fulltime.printType();
console.log(`Luong:${fulltime.calculateSalary().toLocaleString()}VND`);
