export type Creneau = { debut: number; fin: number }; // heures, exemple : 10 -> 11

// Deux creneaux se chevauchent si chacun commence avant la fin de l'autre (inegalites strictes)
export const seChevauchent = (a: Creneau, b: Creneau) =>
  a.debut < b.fin && b.debut < a.fin;

// Concurrence : "verifier puis ecrire" n'est pas un processus atomique
export class Agenda {
  private pris: Creneau[] = [];
  private contrainte!: boolean;

  constructor(contrainte: boolean) {
    this.contrainte = contrainte;
  }

  async reserver(c: Creneau): Promise<boolean> {
    // 1. je verifie
    const libre = !this.pris.some((p: Creneau) => seChevauchent(p, c));

    // 2. je laisse passer un peu de temps (l'autre requete passe ici)
    await new Promise<void>((r: () => void) => setTimeout(r, 0));

    // 3. je verifie encore dernier rempart
    if (this.contrainte && this.pris.some((p: Creneau) => seChevauchent(p, c)))
      return false;

    if (!libre) return false;

    this.pris.push(c);
    return true;
  }
}

/*
Deux creneaux se chevauchent si chacun commence avant la fin de l'autre.
Inegalites strictes, pas larges, sinon on ne peut plus reserver a la suite.

NB :  meme avec la regle, si deux demandes arrivent en meme temps, elles
      peuvent toutes deux passer. La base doit etre le dernier rempart
      avec une contrainte d'unicite.
*/

