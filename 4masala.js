class Person{
    constructor(name,age){
        this.name = name,
        this.age = age
    }

    getInfo(){
        return {
            name: this.name,
            age: this.age
        }
    }
}

class Student extends Person{
    constructor(StudentId,name,age){
        super(name,age),
        this.StudentId = StudentId,
        this.subjects = []
    }

    addSubject(subject){
        const exsist = this.subjects.find(item => item === subject)
        if(!exsist){
            this.subjects.push(subject)
        }
    }
    getInfo(){
        return {
            studentId: this.StudentId,
            name: this.name,
            age: this.age,
            subjects: this.subjects
        }
    }
}

class Teacher extends Person{
    constructor(name,age,salary){
        super(name,age),
        this.salary = salary
        this.subjects = []
    }

    addSubject(subject){
        const exsist = this.subjects.find(item => item === subject)
        if(!exsist){
            this.subjects.push(subject)
        }else{
            return "Allaqachon mavjud!"
        }
    }

    getInfo(){
        return{
            name: this.name,
            age: this.age,
            salary: this.salary,
            subjects: this.subjects

        }
    }
}

class Course{
    constructor(name){
        this.name = name,
        this.teacher = null
        this.students = []
    }
    addStudent(student){
        const temp = this.students.some(item => item.studentId === student.studentId)
            if(!temp){
                this.students.push(student)
            }
            else{
                return "Allaqachon mavjud!"
            }
    }
    removeStudent(id){
        const temp = this.students.filter(item => item.StudentId !== id)
        this.students = temp
    }

    setTeacher(teacherName){
        this.teacher = teacherName
    }
    getStudents(){
        return this.students
    }
    getCourseInfo(){
        return {
            name: this.name,
            teacher: this.teacher,
            students : this.students
        }
    }

}

const student1 = new Student(101, "Vali", 20)

student1.addSubject("Math")
student1.addSubject("English")
student1.addSubject("Math")
console.log(student1.getInfo())

const teacher1 = new Teacher("Gulshan", 35, "1200$")

teacher1.addSubject("Geography")
teacher1.addSubject("History")
teacher1.addSubject("Geography")

console.log(teacher1.getInfo())

const course = new Course("Frontend")

course.setTeacher(teacher1)

course.addStudent(student1)

const student2 = new Student(102, "Hasan", 22)

course.addStudent(student2)
course.addStudent(student1)

console.log(course.getCourseInfo())
console.log(course.getStudents().length)


course.removeStudent(101)

console.log(course.getStudents())
console.log(course.getStudents().length)