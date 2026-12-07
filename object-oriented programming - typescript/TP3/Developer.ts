import { Employee } from "./Employee.ts";

export class Developer extends Employee {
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

  code() {
    console.log(`${this.name} is coding in ${this._language}.`);
  }

  override displayInfo() {
    console.log(`Developer: ${super.name}`);
    console.log(`Salary: ${this._salary}`);
    console.log(`Programming Language: ${this._language}`);
  }
}
