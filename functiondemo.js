"use strict";
function addition(a, b) {
    return a + b;
}
let ad = addition(10, 5);
console.log(ad);
//class
class student {
    ss = "Mohan";
    studentname() {
        console.log("student name", this.ss);
    }
}
const stu = new student();
stu.studentname();
