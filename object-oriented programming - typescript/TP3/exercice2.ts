import { Designer } from "./Designer.ts";
import { Developer } from "./Developer.ts";
import { Employee } from "./Employee.ts";
import { Manager } from "./Manager.ts";

let developer!: Developer;
let designer!: Designer;
let employee!: Employee;

try {
  console.log("Creating a Developer...");
  developer = new Developer("Hannah", 40000, "TypeScript");
  developer.displayInfo();

  console.log("\nCreating a Designer...");
  designer = new Designer("Jules", 35000, "Figma");
  designer.displayInfo();

  console.log("\nUpcasting Developer to Employee...");
  employee = developer;
  employee.displayInfo();

  console.log("\nUpcasting Designer to Employee...");
  employee = designer;
  employee.displayInfo();

  console.log("\nDisplaying information for all employees...");
  const employees: Employee[] = [developer, designer];
  employees.forEach((emp) => {
    console.log("\nEmployee Info:");
    emp.displayInfo();
  });

  console.log("\nCreating a Manager...");
  const manager = new Manager("Alice", 60000, employees);
  manager.displayInfo();
  console.log(`\nNumber of Team Members: ${manager.numberOfTeamMembers()}`);
} catch (error: any) {
  console.error(error.message);
}
