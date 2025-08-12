"use strict";
class Student1 {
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
    setName(newName) {
        this.name = newName;
    }
}
let allStudents1 = [];
class ClassRoom1 {
    constructor() {
        this.students = [];
    }
    showStudents() {
        if (this.students.length === 0) {
            console.log("Không có học sinh trong lớp.");
            return;
        }
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Tên: ${s.getName()}`);
        });
    }
    addStudent(student) {
        this.students.push(student);
    }
    // Trả về 1 học sinh hoặc undefined (dùng find, không dùng filter)
    findStudentById(id) {
        return this.students.find(s => s.getId() === id);
    }
    addStudentInClass(studentId) {
        const index = allStudents1.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents1[index]);
            allStudents1.splice(index, 1);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${studentId} trong allStudents.`);
        }
    }
    removeStudent(id) {
        const index = this.students.findIndex(s => s.getId() === id);
        if (index !== -1) {
            // chuyển học sinh trở lại allStudents
            allStudents1.push(this.students[index]);
            this.students.splice(index, 1);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${id} trong lớp.`);
        }
    }
    editStudent(id, newName) {
        const student = this.findStudentById(id); // đây là Student1 | undefined
        if (student) {
            student.setName(newName); // dùng setter -> an toàn, không truy cập thuộc tính private
            console.log(`Đã sửa tên học sinh ID ${id} thành "${newName}".`);
        }
        else {
            console.log(`Không tìm thấy học sinh ID ${id} để chỉnh sửa.`);
        }
    }
}
// --- Tạo dữ liệu ---
allStudents1.push(new Student1(1, "Nguyễn Văn A"), new Student1(2, "Trần Thị B"), new Student1(3, "Lê Văn C"), new Student1(4, "Phạm Thị D"), new Student1(5, "Hoàng Văn E"), new Student1(6, "Lại Hoàng F"));
const classA = new ClassRoom1();
const classB = new ClassRoom1();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
console.log("Lớp 1 ban đầu:");
classA.showStudents();
console.log("\nLớp 2 ban đầu:");
classB.showStudents();
console.log("\n--- Thử edit và remove ---");
// Sửa tên học sinh ID 2 trong lớp 1
classA.editStudent(2, "Trần Thị B (Updated)");
classA.showStudents();
// Xóa học sinh ID 3 khỏi lớp1 -> chuyển về allStudents
classA.removeStudent(3);
console.log("\nSau khi remove ID 3 khỏi lớp 1:");
classA.showStudents();
console.log("\nallStudents còn lại:", allStudents1.map(s => `${s.getId()}:${s.getName()}`));
