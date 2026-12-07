export class BankAccount {
  private _holder!: string;
  private _solde!: number;

  constructor(holder: string, solde: number = 0) {
    if (holder.trim() === "") {
      throw new Error("Error - Invalid account holder. Please enter a valid name.");
    }
    this._holder = holder;

    if (solde < 0) {
      throw new Error(
        `Error - Invalid balance: ${solde}. Please enter a number greater than or equal to zero`,
      );
    }
    this._solde = solde;
  }

  depositMoney(amount: number) {
    if (amount <= 0) {
      throw new Error(
        `Error - Invalid deposit amount: ${amount}. Please enter a positive number.`,
      );
    }
    this._solde += amount;
  }

  withdrawMoney(amount: number) {
    if (amount <= 0) {
      throw new Error(
        `Error - Invalid withdrawal amount: ${amount}. Please enter a positive number.`,
      );
    }
    if (amount > this._solde) {
      throw new Error(`Error - Insufficient funds: ${this._solde}.`);
    }
    this._solde -= amount;
  }

  displayInfo() {
    console.log(`Account Holder: ${this._holder}`);
    console.log(`Balance: ${this._solde}`);
  }
}
