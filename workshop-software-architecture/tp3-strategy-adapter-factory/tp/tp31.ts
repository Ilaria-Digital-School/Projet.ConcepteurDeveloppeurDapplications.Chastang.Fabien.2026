// Avant : une cascade de "if" qui grossit a chaque nouveau tarif

export function prixAvant(type: string, base: number): number {
  if (type === "etudiant") return base * 0.5;
  else if (type === "abonne") return base * 0.8;
  return base;
}

// Apres (Strategy) : un contrat + une classe par tarif

export interface Tarif {
  prix(base: number): number;
}

export class TarifPlein implements Tarif {
  prix(b: number) {
    return b;
  }
}

export class TarifReduit implements Tarif {
  constructor(private remise: number) {} // 0.5 = moitie prix

  prix(b: number) {
    return b * (1 - this.remise);
  }
}

export class TarifGratuitLeLundi implements Tarif {
  // vrai comportement different
  constructor(private jour: number) {}

  prix(b: number) {
    return this.jour === 1 ? 0 : b;
  }
}

export class Caisse {
  constructor(private tarif: Tarif) {} // recu de l'exterieur

  total(base: number) {
    return this.tarif.prix(base);
  }
}

