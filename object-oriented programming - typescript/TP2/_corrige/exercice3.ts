// TP 2, exercice 3 : un compte bancaire qui se protege.
// Lancer : npx tsx exercice3.ts   (ou node exercice3.ts avec Node 23.6 et plus)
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

class CompteBancaire {
  private titulaire: string;
  private solde: number;

  constructor(titulaire: string, soldeInitial: number) {
    if (soldeInitial < 0) throw new Error('Le solde initial est negatif');
    this.titulaire = titulaire;
    this.solde = soldeInitial;
  }

  getTitulaire(): string {
    return this.titulaire;
  }

  getSolde(): number {
    return this.solde;
  }

  deposer(montant: number): void {
    if (montant <= 0) throw new Error('Un depot est superieur a 0');
    this.solde += montant;
  }

  // Un retrait refuse est un cas normal : la methode repond vrai ou faux
  retirer(montant: number): boolean {
    if (montant <= 0 || montant > this.solde) {
      return false;
    }
    this.solde -= montant;
    return true;
  }
}

const compte = new CompteBancaire('Alice', 500);

compte.deposer(200);
compte.deposer(50);
verifier(compte.getSolde() === 750, 'apres les depots');

verifier(compte.retirer(100) === true, 'retrait accepte');
verifier(compte.retirer(650) === true, 'retrait de tout le solde');
verifier(compte.getSolde() === 0, 'solde a zero');

// Un retrait superieur au solde echoue, et le solde ne bouge pas
verifier(compte.retirer(1) === false, 'retrait superieur au solde');
verifier(compte.retirer(-20) === false, 'retrait negatif');
verifier(compte.getSolde() === 0, 'le solde ne devient jamais negatif');

verifier(estRefuse(() => compte.deposer(0)), 'depot nul');
verifier(estRefuse(() => new CompteBancaire('Bob', -300)), 'solde initial negatif');

console.log(compte.getTitulaire(), compte.getSolde()); // Alice 0

// Jamais appelee : montre que le compilateur interdit de toucher au solde
function refuseParLeCompilateur(): void {
  // @ts-expect-error : 'solde' est prive
  compte.solde = 1000000;
}
void refuseParLeCompilateur;

console.log('TP2 exercice 3 : OK');
