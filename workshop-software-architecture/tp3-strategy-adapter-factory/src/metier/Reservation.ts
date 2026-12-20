export type Reservation = {
  id: string;
  salleId: string;
  membreId: string;
  debut: Date;
  fin: Date;
  statut: "confirmee" | "annulee";
};
