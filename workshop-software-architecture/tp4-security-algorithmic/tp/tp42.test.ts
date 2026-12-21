/* 
Ecrivez seChevauchent et testez les cinq cas. Puis prouvez par un test que deux reservations 
simultanees passent toutes les deux sans contrainte, et qu'une seule passe avec contrainte
*/

// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import { test } from "node:test";
// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import assert from "node:assert/strict";

import { seChevauchent as s, Agenda } from "./tp42.ts";

test("Les cinq cas", () => {
  assert.equal(s({ debut: 10, fin: 11 }, { debut: 10, fin: 11 }), true); // indentiques
  assert.equal(s({ debut: 10, fin: 11 }, { debut: 10.5, fin: 11.5 }), true); // chevauchent partiel
  assert.equal(s({ debut: 10, fin: 12 }, { debut: 10.5, fin: 11 }), true); // inclus
  assert.equal(s({ debut: 10, fin: 11 }, { debut: 11, fin: 12 }), false); // contigus
  assert.equal(s({ debut: 8, fin: 9 }, { debut: 14, fin: 15 }), false); // disjoints
});

const deux = async (a: Agenda) =>
  Promise.all([
    a.reserver({ debut: 10, fin: 11 }),
    a.reserver({ debut: 10, fin: 11 }),
  ]);

test("Sans contrainte : deux reservations passent (bug de concurrence)", async () => {
  assert.deepEqual(await deux(new Agenda(false)), [true, true]);
});

test("Avec contrainte : une seule reservation passe", async () => {
  assert.deepEqual((await deux(new Agenda(true))).sort(), [false, true]);
});

