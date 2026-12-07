import { Developer } from "./Developer.ts";

let developer!: Developer;

try {
  developer = new Developer("Jules", 40000, "TypeScript");
  console.log(`Developer created successfully. Name: ${developer.name}\n`);

  developer.code();
  developer.displayInfo();

  // developer._name = "Hannah";
  // developer.displayInfo();

  console.log("\nChanging developer's name to 'Hannah'...");
  developer.changeName("Hannah");
  developer.displayInfo();
} catch (error: any) {
  console.error(error.message);
}
