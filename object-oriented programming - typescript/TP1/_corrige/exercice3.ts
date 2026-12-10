// TP 1, exercice 3 : les produits d'une boutique.
// Lancer : npx tsx exercice3.ts   (ou node exercice3.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

class Produit {
  nom: string;
  prix: number;
  quantiteStock: number;

  constructor(nom: string, prix: number, quantiteStock: number) {
    this.nom = nom;
    this.prix = prix;
    this.quantiteStock = quantiteStock;
  }

  afficherProduit(): string {
    return `${this.nom} : ${this.prix} EUR, ${this.quantiteStock} en stock`;
  }

  modifierPrix(nouveauPrix: number): void {
    this.prix = nouveauPrix;
  }

  acheter(quantite: number): void {
    this.quantiteStock -= quantite;
  }
}

const ordinateur = new Produit('Ordinateur', 899, 10);
const telephone = new Produit('Telephone', 499, 25);
const tablette = new Produit('Tablette', 329, 8);

ordinateur.acheter(2);
tablette.modifierPrix(299);

console.log(ordinateur.afficherProduit()); // Ordinateur : 899 EUR, 8 en stock
console.log(telephone.afficherProduit());  // Telephone : 499 EUR, 25 en stock
console.log(tablette.afficherProduit());   // Tablette : 299 EUR, 8 en stock

verifier(ordinateur.quantiteStock === 8, 'stock apres achat');
verifier(telephone.quantiteStock === 25, 'les autres produits ne bougent pas');
verifier(tablette.prix === 299, 'prix modifie');
console.log('TP1 exercice 3 : OK');
