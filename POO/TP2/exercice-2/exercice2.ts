import { Book } from "./Book.ts";

try {
  const book = new Book("American psycho", "Bret Easton Ellis", 5.99, 5);

  console.log("Book information:");
  console.log(`Title: ${book.title}`);
  console.log(`Author: ${book.author}`);
  console.log(`Price: ${book.price}`);
  console.log(`Stock: ${book.stock}`);
} catch (error: any) {
  console.error(error.message);
}

try {
  console.log("\nTrying to create a book with an invalid title:");
  const invalidBook1 = new Book("", "Author", 10, 5);
} catch (error: any) {
  console.error(error.message);
}

try {
  console.log("\nTrying to create a book with an invalid author:");
  const invalidBook2 = new Book("Title", "", 10, 5);
} catch (error: any) {
  console.error(error.message);
}

try {
  console.log("\nTrying to create a book with an invalid price:");
  const invalidBook3 = new Book("Title", "Author", -10, 5);
} catch (error: any) {
  console.error(error.message);
}

try {
  console.log("\nTrying to create a book with an invalid stock:");
  const invalidBook4 = new Book("Title", "Author", 10, 2.5);
} catch (error: any) {
  console.error(error.message);
}
