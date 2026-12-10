// TP 2, exercice 2 : un livre toujours coherent.
// Lancer : npx tsx exercice2.ts   (ou node exercice2.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

function estRefuse(action: () => void): boolean {
  try {
    action();
    return false;
  } catch {
    return true;
  }
}

class Livre {
  private titre: string;
  private auteur: string;
  private prix: number;
  private nombreExemplaires: number;

  constructor(titre: string, auteur: string, prix: number, nombreExemplaires: number) {
    // Tout est verifie avant la premiere affectation : pas de livre a moitie construit
    if (titre.trim() === '') throw new Error('Le titre est vide');
    if (auteur.trim() === '') throw new Error("L'auteur est vide");
    if (prix < 0) throw new Error('Le prix est negatif');
    if (nombreExemplaires < 0) throw new Error("Le nombre d'exemplaires est negatif");

    this.titre = titre;
    this.auteur = auteur;
    this.prix = prix;
    this.nombreExemplaires = nombreExemplaires;
  }

  // Des getters, aucun setter : une fois cree, le livre ne change plus
  getTitre(): string {
    return this.titre;
  }

  getAuteur(): string {
    return this.auteur;
  }

  getPrix(): number {
    return this.prix;
  }

  getNombreExemplaires(): number {
    return this.nombreExemplaires;
  }
}

const livre = new Livre('Les Miserables', 'Victor Hugo', 25, 3);
console.log(livre.getTitre(), livre.getAuteur(), livre.getPrix(), livre.getNombreExemplaires());

verifier(estRefuse(() => new Livre('', 'Victor Hugo', 25, 3)), 'titre vide');
verifier(estRefuse(() => new Livre('Les Miserables', ' ', 25, 3)), 'auteur vide');
verifier(estRefuse(() => new Livre('Les Miserables', 'Victor Hugo', -1, 3)), 'prix negatif');
verifier(estRefuse(() => new Livre('Les Miserables', 'Victor Hugo', 25, -3)), 'exemplaires negatifs');
console.log('TP2 exercice 2 : OK');
