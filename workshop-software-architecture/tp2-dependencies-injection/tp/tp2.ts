export interface Repo {
  existe(salle: string, heure: number): boolean;
  ajouter(salle: string, heure: number): void;
}

export interface Mailer {
  envoyer(a: string, texte: string): void;
}

// ==================================================================
// Avant : class Service { repo = new RepoPostgres(); mail = new ClientSMTP(); ... } -> intestable
// Apres : le service recoit ses partenaires

export class Service {
  private repo!: Repo;
  private mail!: Mailer;

  constructor(repo: Repo, mail: Mailer) {
    this.repo = repo;
    this.mail = mail;
  }

  reserver(membre: string, salle: string, heure: number): "ok" | "pris" {
    if (this.repo.existe(salle, heure)) return "pris";
    this.repo.ajouter(salle, heure);
    this.mail.envoyer(membre, "Reserve : " + salle + " a" + heure + "h");

    return "ok";
  }
}

// ==================================================================
// Les "faux" pour les test (doublures)

export class RepoFaux implements Repo {
  public lignes!: string[];

  constructor(lignes: string[] = []) {
    this.lignes = lignes;
  }

  existe(s: string, h: number) {
    return this.lignes.includes(s + h);
  }

  ajouter(s: string, h: number) {
    this.lignes.push(s + h);
  }
}

export class MailerEspion implements Mailer {
  envoyes: string[] = [];

  envoyer(a: string, t: string) {
    this.envoyes.push(a + ":" + t);
  }
}

// ==================================================================
// La racine de composition : le seul endroit ou l'on ecrit "new" réellement

export function construire() {
  return new Service(new RepoFaux(), new MailerEspion());
}

// 1. Le service ne dit pas quelle base ni quel mailer : il connait seulement les contrats Repo et Mailer
// 2. Pour les tests, on frabrique des faux (RepoFaux, MailerEspion). Le teste tourne en quelques millisecondes
// 3. Le seul endroit ou l'on ecrit "new" réellement est la racine de composition (construire)

