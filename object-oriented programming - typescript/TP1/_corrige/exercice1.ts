// TP 1, exercice 1 : un compte bancaire.
// Lancer : npx tsx exercice1.ts   (ou node exercice1.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

class CompteBancaire {
  // Les attributs : ce que chaque compte sait sur lui-meme
  titulaire: string;
  solde: number;

  constructor(titulaire: string, solde: number) {
    this.titulaire = titulaire;
    this.solde = solde;
  }

  // Les methodes : ce que chaque compte sait faire
  deposer(montant: number): void {
    this.solde += montant;
  }

  retirer(montant: number): void {
    this.solde -= montant;
  }

  afficher(): string {
    return `${this.titulaire} : ${this.solde} EUR`;
  }
}

// Deux objets, fabriques a partir de la meme classe
const compteDominique = new CompteBancaire('Dominique', 1000);
const compteSandra = new CompteBancaire('Sandra', 250);

compteDominique.deposer(200);
compteDominique.retirer(50);

console.log(compteDominique.afficher()); // Dominique : 1150 EUR
console.log(compteSandra.afficher());    // Sandra : 250 EUR

// Le depot chez Dominique n'a pas touche le compte de Sandra
verifier(compteDominique.solde === 1150, 'solde de Dominique');
verifier(compteSandra.solde === 250, 'solde de Sandra inchange');
console.log('TP1 exercice 1 : OK');
