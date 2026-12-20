import { ReservationService } from "../metier/ReservationService";

export class ReservationController {
  constructor(private readonly service: ReservationService) {}

  async reserver(req: any) {
    const { salleId, membreId, debut, fin } = req.body ?? {};

    if (
      typeof salleId !== "string" ||
      typeof membreId !== "string" ||
      typeof debut !== "string" ||
      typeof fin !== "string" ||
      Number.isNaN(Date.parse(debut)) ||
      Number.isNaN(Date.parse(fin))
    )
      return { status: 400, body: { message: "Donnees invalides" } };

    const resultat = await this.service.reserver({
      salleId,
      membreId,
      debut: new Date(debut),
      fin: new Date(fin),
    });

    if (!resultat.ok) return { status: 422, body: { erreur: resultat.raison } };

    return { status: 201, body: resultat.reservation };
  }
}

