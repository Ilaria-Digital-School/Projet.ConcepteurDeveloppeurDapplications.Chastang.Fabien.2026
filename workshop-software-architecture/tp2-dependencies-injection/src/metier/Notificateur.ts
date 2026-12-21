import type { Reservation } from "./Reservation.ts";

export interface Notificateur {
  confirmationCreee(r: Reservation): Promise<void>;
}

