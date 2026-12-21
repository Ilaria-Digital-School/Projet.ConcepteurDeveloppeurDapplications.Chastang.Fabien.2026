// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import { test } from "node:test";
// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import assert from "node:assert/strict";

import { Caisse, TarifPlein, TarifReduit, TarifGratuitLeLundi } from "./tp31.ts";

test("Trois tarifs, la caisse ne change jamais", () => {
  assert.equal(new Caisse(new TarifPlein()).total(20), 20);
  assert.equal(new Caisse(new TarifReduit(0.5)).total(20), 10);
  assert.equal(new Caisse(new TarifGratuitLeLundi(1)).total(20), 0);
  assert.equal(new Caisse(new TarifGratuitLeLundi(3)).total(20), 20);
});

