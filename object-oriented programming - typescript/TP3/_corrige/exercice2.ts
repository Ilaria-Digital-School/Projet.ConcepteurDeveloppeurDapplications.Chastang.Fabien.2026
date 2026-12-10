// TP 3, exercice 2 : redefinition et polymorphisme (et le defi Manager).
// Lancer : npx tsx exercice2.ts   (ou node exercice2.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

class Employe {
  private _nom: string;
  protected salaire: number;

  constructor(nom: string, salaire: number) {
    this._nom = nom;
    this.salaire = salaire;
  }

  get nom(): string {
    return this._nom;
  }

  afficherInformations(): string {
    return `${this.nom}, ${this.salaire} EUR`;
  }
}

class Developpeur extends Employe {
  langage: string;

  constructor(nom: string, salaire: number, langage: string) {
    super(nom, salaire);
    this.langage = langage;
  }

  // override : le compilateur verifie que la methode existe dans la mere
  override afficherInformations(): string {
    // super.xxx() reutilise la version de la mere au lieu de la recopier
    return `${super.afficherInformations()}, developpe en ${this.langage}`;
  }
}

class Designer extends Employe {
  outil: string;

  constructor(nom: string, salaire: number, outil: string) {
    super(nom, salaire);
    this.outil = outil;
  }

  override afficherInformations(): string {
    return `${super.afficherInformations()}, travaille avec ${this.outil}`;
  }
}

// Le defi
class Manager extends Employe {
  equipe: Employe[];

  constructor(nom: string, salaire: number, equipe: Employe[]) {
    super(nom, salaire);
    this.equipe = equipe;
  }

  override afficherInformations(): string {
    return `${super.afficherInformations()}, encadre ${this.tailleEquipe()} personne(s)`;
  }

  tailleEquipe(): number {
    return this.equipe.length;
  }
}

const dev = new Developpeur('Florian', 3200, 'TypeScript');
const designer = new Designer('Ines', 3000, 'Figma');

// Type de la reference : Employe. Type reel de l'objet : Developpeur.
const e1: Employe = dev;
const e2: Employe = designer;
console.log(e1.afficherInformations()); // la version de Developpeur
console.log(e2.afficherInformations()); // la version de Designer

const manager = new Manager('Sonia', 4100, [dev, designer]);
const employes: Employe[] = [dev, designer, manager];

// Aucun if : chaque objet sait comment se presenter
for (const employe of employes) {
  console.log(employe.afficherInformations());
}

verifier(e1.afficherInformations() === 'Florian, 3200 EUR, developpe en TypeScript', 'developpeur');
verifier(e2.afficherInformations() === 'Ines, 3000 EUR, travaille avec Figma', 'designer');
verifier(employes[2].afficherInformations() === 'Sonia, 4100 EUR, encadre 2 personne(s)', 'manager');
console.log('TP3 exercice 2 : OK');
