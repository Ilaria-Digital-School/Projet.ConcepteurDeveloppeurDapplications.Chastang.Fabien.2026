// TP 3, exercice 1 : une classe mere, deux classes filles.
// Lancer : npx tsx exercice1.ts   (ou node exercice1.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

class Employe {
  // Prive : ni l'exterieur ni les filles n'ecrivent dedans
  private _nom: string;
  // Protege : visible dans Employe et dans ses filles
  protected salaire: number;

  constructor(nom: string, salaire: number) {
    this._nom = nom;
    this.salaire = salaire;
  }

  // Un getter sans setter : le nom se lit, il ne s'ecrit pas
  get nom(): string {
    return this._nom;
  }

  changerNom(nouveauNom: string): void {
    if (nouveauNom.trim() === '') throw new Error('Le nom est vide');
    this._nom = nouveauNom;
  }

  afficherInformations(): string {
    return `${this.nom}, ${this.salaire} EUR`;
  }
}

class Developpeur extends Employe {
  langage: string;

  constructor(nom: string, salaire: number, langage: string) {
    super(nom, salaire); // le constructeur de la mere fait sa part
    this.langage = langage;
  }

  coder(): string {
    return `${this.nom} developpe en ${this.langage}`;
  }
}

// Etape 12 : la seconde fille
class Designer extends Employe {
  outil: string;

  constructor(nom: string, salaire: number, outil: string) {
    super(nom, salaire);
    this.outil = outil;
  }

  afficherOutil(): string {
    return `${this.nom} travaille avec ${this.outil}`;
  }
}

const dev = new Developpeur('Florian', 3200, 'TypeScript');
console.log(dev.coder());                // Florian developpe en TypeScript
console.log(dev.afficherInformations()); // methode heritee : Florian, 3200 EUR

dev.changerNom('Florian Martin');
console.log(dev.nom); // Florian Martin

const designer = new Designer('Ines', 3000, 'Figma');
console.log(designer.afficherOutil()); // Ines travaille avec Figma

verifier(dev.coder() === 'Florian Martin developpe en TypeScript', 'coder');
verifier(dev.afficherInformations() === 'Florian Martin, 3200 EUR', 'methode heritee');
verifier(designer.afficherOutil() === 'Ines travaille avec Figma', 'designer');

// Jamais appelee : ce que le compilateur refuse
function refuseParLeCompilateur(): void {
  // @ts-expect-error : 'nom' n'a qu'un getter, on ne peut pas lui affecter de valeur
  dev.nom = 'Autre';
  // @ts-expect-error : 'salaire' est protege, invisible hors de la classe et de ses filles
  console.log(dev.salaire);
}
void refuseParLeCompilateur;

console.log('TP3 exercice 1 : OK');
