export class Book {
  private _title!: string;
  private _author!: string;
  private _price!: number;
  private _stock!: number;

  constructor(
    title: string,
    author: string,
    price: number = 0,
    stock: number = 0,
  ) {
    if (title.trim() === "") {
      throw new Error("Error - Invalid title. Please enter a non-empty string.");
    }
    this._title = title;

    if (author.trim() === "") {
      throw new Error("Error - Invalid author. Please enter a non-empty string.");
    }
    this._author = author;

    if (price < 0) {
      throw new Error(
        `Error - Invalid price: ${price}. Please enter a number greater than or equal to zero.`,
      );
    }
    this._price = price;

    if (!Number.isInteger(stock) || stock < 0) {
      throw new Error(
        `Error - Invalid stock: ${stock}. Please enter an integer greater than or equal to zero.`,
      );
    }
    this._stock = stock;
  }

  // Getters
  get title(): string {
    return this._title;
  }
  get author(): string {
    return this._author;
  }
  get price(): number {
    return this._price;
  }
  get stock(): number {
    return this._stock;
  }
}
