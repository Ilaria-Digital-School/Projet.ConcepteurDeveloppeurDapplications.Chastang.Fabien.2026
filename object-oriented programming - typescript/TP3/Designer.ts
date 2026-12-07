import { Employee } from "./Employee.ts";

export class Designer extends Employee {
  private _tool!: string;

  constructor(name: string, salary: number, designTool: string) {
    super(name, salary);

    if (designTool.trim() === "") {
      throw new Error(
        "Error - Invalid design tool. Please enter a non-empty string.",
      );
    }
    this._tool = designTool;
  }

  design() {
    console.log(`${this.name} is designing with ${this._tool}.`);
  }

  override displayInfo() {
    console.log(`Designer: ${super.name}`);
    console.log(`Salary: ${this._salary}`);
    console.log(`Design Tool: ${this._tool}`);
  }
}
