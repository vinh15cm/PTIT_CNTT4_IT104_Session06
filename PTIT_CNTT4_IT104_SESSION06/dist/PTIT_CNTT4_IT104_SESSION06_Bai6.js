"use strict";
//lop student
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
// mang chua tat ca hoc sinh
let allStudents = [];
// lop classroom
class ClassRoom {
    constructor() {
        this.students = [];
    }
    // in danh sach hoc sinh trong lop
    showStudents() {
        this.students.forEach(students => {
            console.log(`ID:${students.getId()}, ten :${students.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    // loc hoc sinh theo id
    filterStudent(id) {
        return this.students.filter(student => student.getId() === id);
    }
    // them hoc sinh tu mang allStudnet vao lop va xoa khoi mang allStudent
    addStudentInClass(studentId) {
        const index = allStudents.findIndex(student => student.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1); // xoa hoc sinh khoi mang
        }
        else {
            console.log(`Khong tim thay hoc sinh ID ${studentId} trong mang allStudent.`);
        }
    }
}
// tao 6 hoc sinh them vao mang
allStudents.push(new Student(1, "Nguyen Van A"), new Student(2, "Tran Thi B"), new Student(3, "Le Van C"), new Student(4, "Pham Thi D"), new Student(5, "Hoang Van E"), new Student(6, "Lai Hoang F"));
// tao 2 lop 
const class1 = new ClassRoom();
const class2 = new ClassRoom();
// them 3 hoc sinh dau vao class 1
class1.addStudentInClass(1);
class1.addStudentInClass(2);
class1.addStudentInClass(3);
// 3 dua con lai vo class 2
class2.addStudentInClass(4);
class2.addStudentInClass(5);
class2.addStudentInClass(6);
// hien thi
console.log("Lop 1:");
class1.showStudents();
console.log("\n Lop 2:");
class2.showStudents();
console.log("\n Mang allStudents con lai", allStudents); // trong
