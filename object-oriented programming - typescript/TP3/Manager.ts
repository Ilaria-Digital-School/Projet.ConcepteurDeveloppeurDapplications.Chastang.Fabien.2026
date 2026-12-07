import { Employee } from "./Employee.ts";

export class Manager extends Employee {
  private _team!: Employee[];

  constructor(name: string, salary: number, team: Employee[] = []) {
    super(name, salary);
    this._team = team;
  }

  override displayInfo() {
    console.log(`Manager: ${super.name}`);
    console.log(`Salary: ${this._salary}`);
    this._team.forEach((member, index) => {
      console.log(`\nTeam Member ${index + 1}`);
      member.displayInfo();
    });
  }

  numberOfTeamMembers(): number {
    return this._team.length;
  }
}
