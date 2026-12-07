export abstract class Employee {
  private _name!: string;
  protected _salary!: number;

  constructor(name: string, salary: number) {
    if (name.trim() === "") {
      throw new Error("Error - Invalid name. Please enter a non-empty string.");
    }
    this._name = name;

    if (salary <= 0) {
      throw new Error(
        `Error - Invalid salary: ${salary}. Please enter a positive number.`,
      );
    }
    this._salary = salary;
  }

  // Getter
  get name(): string {
    return this._name;
  }

  displayInfo() {
    console.log(`Employee: ${this._name}`);
    console.log(`Salary: ${this._salary}`);
  }

  changeName(newName: string) {
    if (newName.trim() === "") {
      throw new Error("Error - Invalid name. Please enter a non-empty string.");
    }
    this._name = newName;
  }

  calculateSalary(): number;
  calculateSalary(premium: number): number;
  calculateSalary(premium: number, bonus: number): number;

  calculateSalary(premium?: number, bonus?: number): number {
    let totalSalary = this._salary;
    if (premium) totalSalary += premium;
    if (bonus) totalSalary += bonus;
    return totalSalary;
  }

  // abstract work(): void;
}
