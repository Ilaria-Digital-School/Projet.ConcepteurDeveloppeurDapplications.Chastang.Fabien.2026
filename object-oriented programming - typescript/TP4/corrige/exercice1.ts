// TP 4, exercice 1 : Employe devient une classe abstraite.
// Lancer : npx tsx exercice1.ts   (ou node exercice1.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

abstract class Employe {
  private _nom: string;
  protected salaire: number;

  constructor(nom: string, salaire: number) {
    this._nom = nom;
    this.salaire = salaire;
  }

  get nom(): string {
    return this._nom;
  }

  // Concrete : heritee telle quelle
  afficherInformations(): string {
    return `${this.nom}, ${this.salaire} EUR`;
  }

  // Abstraite : pas de corps, chaque fille doit l'ecrire
  abstract travailler(): string;
}

class Developpeur extends Employe {
  langage: string;

  constructor(nom: string, salaire: number, langage: string) {
    super(nom, salaire);
    this.langage = langage;
  }

  override travailler(): string {
    return `${this.nom} developpe en ${this.langage}`;
  }
}

class Designer extends Employe {
  outil: string;

  constructor(nom: string, salaire: number, outil: string) {
    super(nom, salaire);
    this.outil = outil;
  }

  override travailler(): string {
    return `${this.nom} travaille avec ${this.outil}`;
  }
}

// Type de la reference : Employe. Type reel : Developpeur, puis Designer.
const e1: Employe = new Developpeur('Florian', 3200, 'TypeScript');
const e2: Employe = new Designer('Ines', 3000, 'Figma');

console.log(e1.travailler()); // Florian developpe en TypeScript
console.log(e2.travailler()); // Ines travaille avec Figma
console.log(e1.afficherInformations()); // Florian, 3200 EUR

verifier(e1.travailler() === 'Florian developpe en TypeScript', 'developpeur');
verifier(e2.travailler() === 'Ines travaille avec Figma', 'designer');

// Jamais appelee : ce que le compilateur refuse
function refuseParLeCompilateur(): void {
  // @ts-expect-error : on ne cree pas d'instance d'une classe abstraite
  new Employe('Personne', 0);
}
void refuseParLeCompilateur;

console.log('TP4 exercice 1 : OK');
