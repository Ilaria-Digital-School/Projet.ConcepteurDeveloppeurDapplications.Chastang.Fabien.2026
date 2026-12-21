import { describe, it, expect } from "vitest";
import type { Reservation } from "../metier/Reservation.ts";
import { InMemoryReservationRepository } from "./InMemoryReservationRepository.ts";
import { ReservationService } from "../metier/ReservationService.ts";
import { NotificateurEspion } from "./NotificateurEspion.ts";

// npx vitest run InMemoryReservationRepository.test.ts

describe("ReservationService", () => {
  it("Refuse deux reservations qui se chevauchent", async () => {
    const existante: Reservation = {
      id: "R1",
      salleId: "S1",
      membreId: "M1",
      debut: new Date("2026-12-15T10:00:00"),
      fin: new Date("2026-12-15T11:00:00"),
      statut: "confirmee",
    };

    const repo = new InMemoryReservationRepository([existante]);
    const notif = new NotificateurEspion();
    const service = new ReservationService(repo, notif);

    const resultat = await service.reserver({
      salleId: "S1",
      membreId: "M2",
      debut: new Date("2026-12-15T10:30:00"),
      fin: new Date("2026-12-15T11:30:00"),
    });

    expect(resultat).toEqual({
      ok: false,
      raison: "creneau_indisponible",
    });
    expect(notif.envoyees).toHaveLength(0);
  });
});

