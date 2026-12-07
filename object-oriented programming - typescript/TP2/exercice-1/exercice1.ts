import { Product } from "./Product.ts";

let computer!: Product;

try {
  computer = new Product("Computer", 1000, 5);

  console.log("Initial product information:");
  console.log(`Name: ${computer.name}`);
  console.log(`Price: ${computer.price}`);
  console.log(`Stock: ${computer.stock}`);

  console.log("\nUpdated product information:");
  computer.name = "Gaming Computer";
  computer.price = 999.99;
  computer.stock = 10;

  console.log(`Name: ${computer.name}`);
  console.log(`Price: ${computer.price}`);
  console.log(`Stock: ${computer.stock}`);
} catch (error: any) {
  console.error(error.message);
}

try {
  console.log("\nTrying to set an invalid name:");
  computer.name = "";
} catch (error: any) {
  console.error(error.message);
}

try {
  console.log("\nTrying to set an invalid price:");
  computer.price = -100;
} catch (error: any) {
  console.error(error.message);
}

try {
  console.log("\nTrying to set an invalid stock:");
  computer.stock = 5.2;
} catch (error: any) {
  console.error(error.message);
}
