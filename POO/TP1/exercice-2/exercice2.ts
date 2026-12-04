import { Student } from "./Student.ts";

const dominiqueStudent = new Student("Dominique", 3);
const sandraStudent = new Student("Sandra", 2);

dominiqueStudent.addGrade(15);
dominiqueStudent.addGrade(9);
dominiqueStudent.addGrade(17);

sandraStudent.addGrade(7);
sandraStudent.addGrade(13);
sandraStudent.addGrade(13);

dominiqueStudent.displayInfo();
console.log(`Average Grade: ${dominiqueStudent.averageGrade()}`);

sandraStudent.displayInfo();
console.log(`Average Grade: ${sandraStudent.averageGrade()}`);