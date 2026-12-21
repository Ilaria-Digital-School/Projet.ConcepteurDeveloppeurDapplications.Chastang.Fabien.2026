// Sans Factory, on peut créer des objets invalides
//
// const r = new Reservation();
// r.heure = 23;  // personne ne l'interdit
// r.salle = "";  // un objet invalide circule partout
//
// Avec Factory, on ne peut créer que des objets valides

export class Reservation {
  readonly salle!: string;
  readonly heure!: number;

  // interdit de faire "new" dehors
  private constructor(salle: string, heure: number) {
    this.heure = heure;
    this.salle = salle;
  }

  static creer(salle: string, heure: number): Reservation {
    if (!salle.trim()) throw new Error("salle vide");

    if (!Number.isInteger(heure) || heure < 8 || heure > 19)
      throw new Error("heure entre 8 et 19");

    return new Reservation(salle, heure); // la seule porte d'entree
  }
}

