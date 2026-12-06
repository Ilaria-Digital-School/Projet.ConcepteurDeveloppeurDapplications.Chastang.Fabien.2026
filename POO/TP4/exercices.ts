import { Designer } from "./Designer.ts";
import { Developer } from "./Developer.ts";
import { Employee } from "./Employee.ts";
import { Robot } from "./Robot.ts";
import type { Worker } from "./Worker.ts";

// Cannot instantiate an abstract class
// try {
//   const employee = new Employee("Alice", 30000);
//   employee.displayInfo();
// } catch (error: any) {
//   console.error(error.message);
// }

// The 2 defined variables are references to the abstract class Employee
let developerEmpl!: Employee;
let designerEmpl!: Employee;

// The 2 defined variables are references to the interface Worker
let developerWork!: Worker;
let designerWork!: Worker;

try {
  // console.log("\n--- Using Employee references ---");
  // // The actual types of the two objects they refer to are the concrete classes Developer and Designer
  // developerEmpl = new Developer("Hannah", 40000, "TypeScript");
  // designerEmpl = new Designer("Jules", 35000, "Figma");

  // // Calling the work() method of each of the two concrete objects Developer and Designer
  // developerEmpl.work();
  // designerEmpl.work();

  console.log("\n--- Using Worker references ---");
  // The actual types of the two objects they refer to are the concrete classes Developer and Designer
  developerWork = new Developer("Hannah", 40000, "TypeScript");
  designerWork = new Designer("Jules", 35000, "Figma");
  
  // Calling the work() method of each of the two concrete objects Developer and Designer
  developerWork.work();
  designerWork.work();

  console.log("\n--- Using an array of Worker references ---");
  const workers: Worker[] = [developerWork, designerWork, new Robot()];
  workers.forEach((worker) => worker.work());
} catch (error: any) {
  console.error(error.message);
}
