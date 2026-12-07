export class BankAccount {
  holder!: string;
  solde!: number;

  constructor(holder: string, solde: number = 0) {
    this.holder = holder;
    if (solde >= 0) {
      this.solde = solde;
    } else {
      console.log("Invalid balance. Please enter a number greater than or equal to zero");
    }
  }

  depositMoney(amount: number) {
    if (amount > 0) {
      this.solde += amount;
    } else {
      console.log("Invalid deposit amount. Please enter a positive number.");
    }
  }

  withdrawMoney(amount: number) {
    if (amount > 0) {
      if (amount <= this.solde) {
        this.solde -= amount;
      } else {
        console.log("Insufficient funds.");
      }
    } else {
      console.log("Invalid withdrawal amount. Please enter a positive number.");
    }
  }

  displayInfo() {
    console.log(`Account Holder: ${this.holder}`);
    console.log(`Balance: ${this.solde}`);
  }
}
