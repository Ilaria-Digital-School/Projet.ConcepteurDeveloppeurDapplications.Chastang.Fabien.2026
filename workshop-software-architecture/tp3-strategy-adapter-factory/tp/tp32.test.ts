// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import { test } from "node:test";
// @ts-ignore: Node.js runtime modules use types supplied by @types/node.
import assert from "node:assert/strict";

import { SmsFlash, NotificateurSms } from "./tp32.ts";

test("L'adaptateur traduit notre appel vers SmsFlash", () => {
  const appels: string[] = [];
  const faux = Object.assign(new SmsFlash(), {
    envoyer: (n: string, t: string) => {
      appels.push(n + "|" + t);
      return 0;
    },
  });
  new NotificateurSms(faux, (m) => "06-" + m).prevenir("ana", "Salle A a 10h");
  assert.deepEqual(appels, ["06-ana|Salle A a 10h"]);
});

test("Un echec du prestataire devient une erreur claire", () => {
  const faux = Object.assign(new SmsFlash(), { envoyer: () => 1 });
  assert.throws(
    () => new NotificateurSms(faux, (m) => m).prevenir("ana", "x"),
    /SMS non envoye/,
  );
});

