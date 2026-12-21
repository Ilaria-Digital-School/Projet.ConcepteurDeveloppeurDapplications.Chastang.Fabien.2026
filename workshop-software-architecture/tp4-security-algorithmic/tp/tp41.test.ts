/* 
Enonce :
- Protegez la route rapport (resevee a la gerante) et la route reserver (utilisateur connecte, corps bien forme)
- Verifiez le code 401, 403, 400, 200 et 201
*/

// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import { test } from "node:test";
// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import assert from "node:assert/strict";

import { rapport, reserver } from "./tp41.ts";

test("Rapport : 401, 403 puis 200", () => {
  assert.equal(rapport({}).code, 401);
  assert.equal(rapport({ user: { nom: "ana", role: "membre" } }).code, 403);
  assert.equal(rapport({ user: { nom: "zoe", role: "gerante" } }).code, 200);
});

test("Reserver : 401, 400 puis 201", () => {
  const ana = { nom: "ana", role: "membre" as const };
  assert.equal(reserver({ body: { salle: "A", heure: 10 } }).code, 401);
  assert.equal(reserver({ user: ana, body: { salle: "A" } }).code, 400);
  assert.equal(
    reserver({ user: ana, body: { salle: "A", heure: 10 } }).code,
    201,
  );
});

