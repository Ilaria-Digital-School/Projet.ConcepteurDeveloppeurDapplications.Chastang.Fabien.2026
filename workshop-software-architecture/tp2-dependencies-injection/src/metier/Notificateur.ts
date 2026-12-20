import { Reservation } from "./Reservation";

export interface Notificateur {
  confirmationCreee(r: Reservation): Promise<void>;
}
