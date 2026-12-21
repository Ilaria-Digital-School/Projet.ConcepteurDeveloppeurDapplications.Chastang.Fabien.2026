/*
Enonce :
- Ecrvez Reservation.creer(salle, heure) : salle non vide, heure entiere entre 8 et 19
- Prouvez par des tests qu'un cas invalide leve une erreur
*/

// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import { test } from "node:test";
// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import assert from "node:assert/strict";

import { Reservation } from "./tp33.ts";

test("Une reservation valide existe", () =>
  assert.equal(Reservation.creer("A", 10).heure, 10));

test("Une reservation invalide ne peut pas exister", () => {
  assert.throws(() => Reservation.creer("", 10), /salle/);
  assert.throws(() => Reservation.creer("A", 23), /heure/);
  assert.throws(() => Reservation.creer("A", 10.5), /heure/);
});

