// TP 2, exercice 1 : un produit et ses accesseurs.
// Lancer : npx tsx exercice1.ts   (ou node exercice1.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

// Renvoie true si l'action leve une erreur : sert a tester les valeurs invalides
function estRefuse(action: () => void): boolean {
  try {
    action();
    return false;
  } catch {
    return true;
  }
}

class Produit {
  private _nom = 'Sans nom';
  private _prix = 0;
  private _stock = 0;

  get nom(): string {
    return this._nom;
  }

  set nom(valeur: string) {
    if (valeur.trim() === '') throw new Error('Le nom est vide');
    this._nom = valeur;
  }

  get prix(): number {
    return this._prix;
  }

  set prix(valeur: number) {
    if (valeur < 0) throw new Error('Le prix est negatif');
    this._prix = valeur;
  }

  get stock(): number {
    return this._stock;
  }

  set stock(valeur: number) {
    if (valeur < 0) throw new Error('Le stock est negatif');
    this._stock = valeur;
  }
}

const produit = new Produit();
produit.nom = 'Clavier';
produit.prix = 49;
produit.stock = 12;
console.log(produit.nom, produit.prix, produit.stock); // Clavier 49 12

// Les valeurs invalides sont refusees, et l'objet garde ses anciennes valeurs
verifier(estRefuse(() => { produit.nom = ''; }), 'nom vide');
verifier(estRefuse(() => { produit.prix = -5; }), 'prix negatif');
verifier(estRefuse(() => { produit.stock = -1; }), 'stock negatif');
verifier(produit.nom === 'Clavier' && produit.prix === 49 && produit.stock === 12, 'etat intact');

// Cette fonction n'est jamais appelee : elle montre ce que le compilateur refuse.
// La ligne sous @ts-expect-error doit etre une erreur, sinon tsc proteste.
function refuseParLeCompilateur(): void {
  // @ts-expect-error : '_prix' est prive
  produit._prix = -5;
}
void refuseParLeCompilateur;

console.log('TP2 exercice 1 : OK');
