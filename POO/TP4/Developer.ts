import { Employee } from "./Employee.ts";
import type { Worker } from "./Worker.ts";

export class Developer extends Employee implements Worker {
  private _language!: string;

  constructor(name: string, salary: number, progLanguage: string) {
    super(name, salary);

    if (progLanguage.trim() === "") {
      throw new Error(
        "Error - Invalid programming language. Please enter a non-empty string.",
      );
    }
    this._language = progLanguage;
  }

  work() {
    console.log(`${this.name} is coding in ${this._language}.`);
  }

  override displayInfo() {
    console.log(`Developer`);
    super.displayInfo();
    console.log(`Programming Language: ${this._language}`);
  }
}
