import type { Reservation } from "../metier/Reservation.ts";
import type { ReservationRepository } from "../metier/ReservationRepository.ts";

export class InMemoryReservationRepository implements ReservationRepository {
  private lignes!: Reservation[];

  constructor(lignes: Reservation[] = []) {
    this.lignes = lignes;
  }

  async confirmeesPourSalle(salleId: string) {
    return this.lignes.filter(
      (r) => r.salleId === salleId && r.statut === "confirmee",
    );
  }

  async reservationsAVenirDuMembre(membreId: string) {
    const maintenant = new Date();
    return this.lignes.filter(
      (r) =>
        r.membreId === membreId &&
        r.statut === "confirmee" &&
        r.debut > maintenant,
    );
  }

  async enregistrer(r: Reservation) {
    this.lignes.push(r);
  }
}

