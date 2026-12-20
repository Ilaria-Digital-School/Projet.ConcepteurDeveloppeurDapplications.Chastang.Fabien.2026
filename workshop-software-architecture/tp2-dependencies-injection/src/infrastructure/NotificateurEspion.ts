import { Notificateur } from "../metier/Notificateur";
import { Reservation } from "../metier/Reservation";

// Un "faux" pour les test (doublures)

export class NotificateurEspion implements Notificateur {
  public envoyees: Reservation[] = [];

  async confirmationCreee(r: Reservation) {
    this.envoyees.push(r);
  }
}
