export class Product {
  private _name!: string;
  private _price!: number;
  private _stock!: number;

  constructor(name: string, price: number = 0, stock: number = 0) {
    this.name = name;
    this.price = price;
    this.stock = stock;
  }

  // Getters
  get name(): string {
    return this._name;
  }

  get price(): number {
    return this._price;
  }

  get stock(): number {
    return this._stock;
  }

  // Setters
  set name(newName: string) {
    if (newName.trim() === "") {
      throw new Error("Error - Invalid name. Please enter a non-empty string.");
    }
    this._name = newName;
  }

  set price(newPrice: number) {
    if (newPrice < 0) {
      throw new Error(
        `Error - Invalid price: ${newPrice}. Please enter a number greater than or equal to zero.`,
      );
    }
    this._price = newPrice;
  }

  set stock(newStock: number) {
    if (!Number.isInteger(newStock) || newStock < 0) {
      throw new Error(
        `Error - Invalid stock: ${newStock}. Please enter an integer greater than or equal to zero.`,
      );
    }
    this._stock = newStock;
  }
}
