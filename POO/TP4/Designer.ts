import { Employee } from "./Employee.ts";
import type { Worker } from "./Worker.ts";

export class Designer extends Employee implements Worker {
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

  work() {
    console.log(`${this.name} is designing with ${this._tool}.`);
  }

  override displayInfo() {
    console.log(`Designer`);
    super.displayInfo();
    console.log(`Design Tool: ${this._tool}`);
  }
}
