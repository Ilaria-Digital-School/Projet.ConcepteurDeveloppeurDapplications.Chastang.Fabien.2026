import { BankAccount } from "./BankAccount.ts";

// Updating the balance directly makes no sense, since deposit and withdrawal
// transactions are based on the existing balance and are the only operations
// possible for a bank account.

let fabienAccount!: BankAccount;

try {
  fabienAccount = new BankAccount("Fabien", 1000);

  console.log("Initial account information:");
  fabienAccount.displayInfo();

  console.log("\nDepositing money...");
  fabienAccount.depositMoney(500);
  fabienAccount.depositMoney(500);
  fabienAccount.displayInfo();

  console.log("\nWithdrawing money...");
  fabienAccount.withdrawMoney(200);
  fabienAccount.withdrawMoney(300);
  fabienAccount.displayInfo();
} catch (error: any) {
  console.error(error.message);
  fabienAccount.displayInfo();
}

try {
  console.log("\nAttempting to deposit a negative amount...");
  fabienAccount.depositMoney(-500);
  fabienAccount.displayInfo();
} catch (error: any) {
  console.error(error.message);
  fabienAccount.displayInfo();
}

try {
  console.log("\nAttempting to withdraw more money than available...");
  fabienAccount.withdrawMoney(2000);
  fabienAccount.displayInfo();
} catch (error: any) {
  console.error(error.message);
  fabienAccount.displayInfo();
}

// try {
//   console.log("\nAttempting to set a balance directly...");
//   fabienAccount._solde = 100;
//   fabienAccount.displayInfo();
// } catch (error: any) {
//   console.error(error.message);
//   fabienAccount.displayInfo();
// }
