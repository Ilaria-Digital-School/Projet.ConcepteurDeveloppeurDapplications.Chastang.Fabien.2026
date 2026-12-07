import { BankAccount } from "./BankAccount.ts";

const dominiqueAccount = new BankAccount("Dominique", 1000);
dominiqueAccount.displayInfo();

const sandraAccount = new BankAccount("Sandra", 500);
sandraAccount.displayInfo();

dominiqueAccount.depositMoney(200);
dominiqueAccount.displayInfo();

sandraAccount.displayInfo();