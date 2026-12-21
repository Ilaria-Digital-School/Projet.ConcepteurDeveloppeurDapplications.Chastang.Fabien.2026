import type { Reservation } from "./Reservation.ts";
import type { ReservationRepository } from "./ReservationRepository.ts";
import type { Notificateur } from "./Notificateur.ts";

type Demande = {
  salleId: string;
  membreId: string;
  debut: Date;
  fin: Date;
};

type Resultat =
  | { ok: true; reservation: Reservation }
  | {
      ok: false;
      raison:
        | "creneau_invalide"
        | "duree_max"
        | "quota_atteint"
        | "creneau_indisponible";
    };

export class ReservationService {
  private readonly repo!: ReservationRepository;
  private readonly notificateur!: Notificateur;

  constructor(repo: ReservationRepository, notificateur: Notificateur) {
    this.repo = repo;
    this.notificateur = notificateur;
  }

  async reserver(d: Demande): Promise<Resultat> {
    if (!d.salleId || !d.membreId || d.fin <= d.debut)
      return { ok: false, raison: "creneau_invalide" };

    const duree = (d.fin.getTime() - d.debut.getTime()) / 60000;

    if (duree > 120) return { ok: false, raison: "duree_max" };

    const jour = d.debut.getDay(); // 0 dimanche, 6 samedi
    const minutes = d.debut.getHours() * 60 + d.debut.getMinutes();

    if (
      jour === 0 ||
      jour === 6 ||
      minutes < 480 ||
      minutes >= 1200 ||
      d.debut.getMinutes() % 30 !== 0 ||
      d.fin.getMinutes() % 30 !== 0
    )
      return { ok: false, raison: "creneau_invalide" };

    const aVenir = await this.repo.reservationsAVenirDuMembre(d.membreId);
    if (aVenir.length >= 3) return { ok: false, raison: "quota_atteint" };

    const existantes = await this.repo.confirmeesPourSalle(d.salleId);
    const conflit = existantes.some((r) => d.debut < r.fin && r.debut < d.fin);

    if (conflit) return { ok: false, raison: "creneau_indisponible" };

    const reservation: Reservation = {
      id: crypto.randomUUID(),
      ...d,
      statut: "confirmee",
    };
    await this.repo.enregistrer(reservation);
    return { ok: true, reservation };
  }
}

