import type { Reservation } from "./Reservation.ts";

export interface ReservationRepository {
  confirmeesPourSalle(salleId: string): Promise<Reservation[]>;
  reservationsAVenirDuMembre(membreId: string): Promise<Reservation[]>;
  enregistrer(reservation: Reservation): Promise<void>;
}

