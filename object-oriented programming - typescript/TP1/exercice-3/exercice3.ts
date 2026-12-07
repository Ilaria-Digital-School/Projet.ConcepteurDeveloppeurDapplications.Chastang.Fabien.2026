import { Product } from "./Product.ts";

const computer = new Product("Computer", 1000, 5);
const phone = new Product("Phone", 500, 10);
const tablet = new Product("Tablet", 300, 0);

computer.displayInfo();
computer.buyProduct(3);
computer.displayInfo();

computer.buyProduct(3);
computer.displayInfo();
