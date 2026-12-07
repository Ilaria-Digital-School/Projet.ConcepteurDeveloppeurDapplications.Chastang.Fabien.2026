import type { Worker } from "./Worker.ts";

export class Robot implements Worker {
  work(): void {
    console.log(`The robot is working.`);
  }
}
