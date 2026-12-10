// TP 4, exercice 2 : l'interface Travailleur (et le Robot).
// Lancer : npx tsx exercice2.ts   (ou node exercice2.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

// Le contrat : aucune ligne de code, seulement ce qu'il faut savoir faire
interface Travailleur {
  travailler(): string;
}

abstract class Employe {
  readonly nom: string;
  protected salaire: number;

  constructor(nom: string, salaire: number) {
    this.nom = nom;
    this.salaire = salaire;
  }

  afficherInformations(): string {
    return `${this.nom}, ${this.salaire} EUR`;
  }
}

// Herite de Employe (est un employe) et implemente Travailleur (sait travailler)
class Developpeur extends Employe implements Travailleur {
  langage: string;

  constructor(nom: string, salaire: number, langage: string) {
    super(nom, salaire);
    this.langage = langage;
  }

  travailler(): string {
    return `${this.nom} developpe en ${this.langage}`;
  }
}

class Designer extends Employe implements Travailleur {
  outil: string;

  constructor(nom: string, salaire: number, outil: string) {
    super(nom, salaire);
    this.outil = outil;
  }

  travailler(): string {
    return `${this.nom} travaille avec ${this.outil}`;
  }
}

// Pour aller plus loin : pas un employe, et pourtant un travailleur
class Robot implements Travailleur {
  travailler(): string {
    return 'Le robot assemble des pieces';
  }
}

const t1: Travailleur = new Developpeur('Florian', 3200, 'TypeScript');
const t2: Travailleur = new Designer('Ines', 3000, 'Figma');
console.log(t1.travailler());
console.log(t2.travailler());

const atelier: Travailleur[] = [t1, t2, new Robot()];
for (const travailleur of atelier) {
  console.log(travailleur.travailler());
}

verifier(t1.travailler() === 'Florian developpe en TypeScript', 'developpeur');
verifier(t2.travailler() === 'Ines travaille avec Figma', 'designer');
verifier(atelier[2].travailler() === 'Le robot assemble des pieces', 'robot');

// Jamais appelee : a travers le contrat, on ne voit que le contrat
function refuseParLeCompilateur(): void {
  // @ts-expect-error : 'afficherInformations' n'existe pas dans Travailleur
  t1.afficherInformations();
}
void refuseParLeCompilateur;

console.log('TP4 exercice 2 : OK');
