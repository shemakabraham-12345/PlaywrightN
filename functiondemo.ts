function addition(a:number,b:number){
    return a+b
}
let ad=addition(10,5)
console.log(ad)

//class
class student{
    ss:string="Mohan"
    studentname()
    {
        console.log("student name",this.ss)
    }
}
const stu=new student()
stu.studentname()