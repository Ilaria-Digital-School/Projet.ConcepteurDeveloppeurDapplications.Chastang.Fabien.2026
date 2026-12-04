import { Designer } from "./Designer.ts";
import { Developer } from "./Developer.ts";
import { Manager } from "./Manager.ts";

// The call to displayInfo() depends on the object (the instantiated class), whereas
// the call to calculateSalary() depends on the parameters passed to the method.

try {
  console.log("Creating a Developer...");
  const developer = new Developer("Hannah", 40000, "TypeScript");
  developer.displayInfo();
  console.log(`Developer's Salary: ${developer.calculateSalary()}`);

  console.log("\nCreating a Designer...");
  const designer = new Designer("Jules", 35000, "Figma");
  designer.displayInfo();
  console.log(`Designer's Salary: ${designer.calculateSalary(1000)}`);

  console.log("\nCreating a Manager...");
  const manager = new Manager("Alice", 60000, [developer, designer]);
  manager.displayInfo();
  console.log(`Manager's Salary: ${manager.calculateSalary(2000, 500)}`);
} catch (error: any) {
  console.error(error.message);
}
