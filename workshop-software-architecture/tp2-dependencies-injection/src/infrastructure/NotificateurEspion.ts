import type { Notificateur } from "../metier/Notificateur.ts";
import type { Reservation } from "../metier/Reservation.ts";

// Un "faux" pour les test (doublures)

export class NotificateurEspion implements Notificateur {
  public envoyees: Reservation[] = [];

  async confirmationCreee(r: Reservation) {
    this.envoyees.push(r);
  }
}
