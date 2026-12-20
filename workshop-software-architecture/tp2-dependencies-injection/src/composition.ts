// Racine de composition
// composition.ts : seul endroit qui assemble les objets concrets

import { ReservationService } from "./metier/ReservationService";
import { ReservationController } from "./presentation/ReservationController";
import { NotificateurMailZen } from "./infrastructure/NotificateurMailZen";
import { SqlReservationRepository } from "./infrastructure/SqlReservationRepository";

const database = {} as any;
const mailZenClient = {} as any;
const emailDe = (_membre: string) => "noreply@example.com";

const repo = new SqlReservationRepository(database);
const notificateur = new NotificateurMailZen(mailZenClient, emailDe);
const service = new ReservationService(repo, notificateur);
const controller = new ReservationController(service);

