// TP 3, exercice 3 : la surcharge.
// Lancer : npx tsx exercice3.ts   (ou node exercice3.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

class Employe {
  readonly nom: string;
  protected salaire: number;

  constructor(nom: string, salaire: number) {
    this.nom = nom;
    this.salaire = salaire;
  }

  // Les trois signatures : ce que l'appelant a le droit d'ecrire.
  // Ici, les valeurs par defaut suffiraient. Les signatures servent
  // surtout quand le type du resultat change selon l'appel.
  calculerSalaire(): number;
  calculerSalaire(prime: number): number;
  calculerSalaire(prime: number, bonus: number): number;
  // Une seule implementation, qui couvre les trois cas
  calculerSalaire(prime = 0, bonus = 0): number {
    return this.salaire + prime + bonus;
  }
}

const employe = new Employe('Florian', 3200);
console.log(employe.calculerSalaire());         // 3200
console.log(employe.calculerSalaire(300));      // 3500
console.log(employe.calculerSalaire(300, 150)); // 3650

verifier(employe.calculerSalaire() === 3200, 'sans argument');
verifier(employe.calculerSalaire(300) === 3500, 'avec la prime');
verifier(employe.calculerSalaire(300, 150) === 3650, 'avec la prime et le bonus');
console.log('TP3 exercice 3 : OK');
