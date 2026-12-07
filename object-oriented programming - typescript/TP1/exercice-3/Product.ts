export class Product {
  name!: string;
  price!: number;
  stock!: number;

  constructor(name: string, price: number, stock: number = 0) {
    this.name = name;
    if (price > 0) {
      this.price = price;
    } else {
      console.log("Invalid price. Please enter a positive number.");
    }
    if (Number.isInteger(stock) && stock >= 0) {
      this.stock = stock;
    } else {
      console.log("Invalid stock. Please enter an integer greater than or equal to zero.");
    }
  }

  displayInfo() {
    console.log(`Product: ${this.name}`);
    console.log(`Price: $${this.price}`);
    console.log(`Stock: ${this.stock}`);
  }

  changePrice(newPrice: number) {
    if (newPrice > 0) {
      this.price = newPrice;
    } else {
      console.log("Invalid price. Please enter a positive number.");
    }
  }

  buyProduct(quantity: number) {
    if (Number.isInteger(quantity) && quantity > 0) {
      if (this.stock >= quantity) {
        this.stock -= quantity;
      } else {
        console.log("Insufficient quantity available.");
      }
    } else {
      console.log("Invalid quantity. Please enter a positive integer.");
    }
  }
}
