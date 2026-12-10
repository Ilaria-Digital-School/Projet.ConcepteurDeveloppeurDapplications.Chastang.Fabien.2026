// TP 1, exercice 2 : les etudiants d'une ecole.
// Lancer : npx tsx exercice2.ts   (ou node exercice2.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

class Etudiant {
  nom: string;
  promotion: string;
  notes: number[] = [];

  constructor(nom: string, promotion: string) {
    this.nom = nom;
    this.promotion = promotion;
  }

  afficherInformations(): string {
    return `${this.nom} (${this.promotion}), ${this.notes.length} note(s)`;
  }

  ajouterNote(note: number): void {
    this.notes.push(note);
  }

  calculerMoyenne(): number {
    // Choix : un etudiant sans note a 0 de moyenne (et pas une division par zero)
    if (this.notes.length === 0) return 0;
    let somme = 0;
    for (const note of this.notes) somme += note;
    return somme / this.notes.length;
  }
}

const etudiant1 = new Etudiant('Amina', 'CDA 2026');
const etudiant2 = new Etudiant('Lucas', 'CDA 2026');

etudiant1.ajouterNote(14);
etudiant1.ajouterNote(16);
etudiant2.ajouterNote(9);
etudiant2.ajouterNote(12);
etudiant2.ajouterNote(15);

console.log(etudiant1.afficherInformations(), etudiant1.calculerMoyenne()); // 15
console.log(etudiant2.afficherInformations(), etudiant2.calculerMoyenne()); // 12

verifier(etudiant1.calculerMoyenne() === 15, 'moyenne de etudiant1');
verifier(etudiant2.calculerMoyenne() === 12, 'moyenne de etudiant2');
verifier(new Etudiant('Nouveau', 'CDA 2026').calculerMoyenne() === 0, 'aucune note');
console.log('TP1 exercice 2 : OK');
