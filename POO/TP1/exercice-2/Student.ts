export class Student {
  name!: string;
  degree!: number;
  grades: number[] = [];

  constructor(name: string, degree: number) {
    this.name = name;
    if (Number.isInteger(degree) && degree >= 1 && degree <= 6) {
      this.degree = degree;
    } else {
      console.log("Invalid degree. Please enter an integer between 1 and 6.");
    }
  }

  displayInfo() {
    console.log(`Student Name: ${this.name}`);
    console.log(`Degree: ${this.degree}`);
    console.log(`Grades: ${this.grades.join(", ")}`);
  }

  addGrade(grade: number) {
    if (grade >= 0 && grade <= 20) {
      this.grades.push(grade);
    } else {
      console.log("Grade must be between 0 and 20.");
    }
  }

  averageGrade(): number | null {
    if (this.grades.length === 0) {
      return null;
    }
    const sum = this.grades.reduce((acc, grade) => acc + grade, 0);
    return Math.round(sum / this.grades.length * 100) / 100; // Round to 2 decimal places
  }
}