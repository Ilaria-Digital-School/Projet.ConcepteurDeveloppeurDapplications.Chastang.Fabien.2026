/*
Ecrivez deux tests du service de tp2.ts :
1. salle libre, la reservation est acceptee et un mail part
2. salle prise, la reservation est refusee et aucun mail ne part
Puis cassez volontairement la regle (supprimez le test existe) 
*/

// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import { test } from "node:test";
// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import assert from "node:assert/strict";

import { Service, RepoFaux, MailerEspion } from "./tp2.ts";

test("Salle libre : acceptee et mail part", () => {
  const mail = new MailerEspion();
  assert.equal(
    new Service(new RepoFaux(), mail).reserver("ana", "A", 10),
    "ok",
  );
  assert.equal(mail.envoyes.length, 1);
});

test("Salle prise: refusee et aucun mail", () => {
  const mail = new MailerEspion();
  assert.equal(
    new Service(new RepoFaux(["A10"]), mail).reserver("bob", "A", 10),
    "pris",
  );
  assert.equal(mail.envoyes.length, 0);
});

