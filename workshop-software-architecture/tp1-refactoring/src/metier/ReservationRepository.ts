import { Reservation } from "./Reservation";

export interface ReservationRepository {
  confirmeesPourSalle(salleId: string): Promise<Reservation[]>;
  reservationsAVenirDuMembre(membreId: string): Promise<Reservation[]>;
  enregistrer(reservation: Reservation): Promise<void>;
}

