// TP 5, pour aller plus loin : la boutique en ligne et ses quatre patterns.
// Lancer : npx tsx boutique.ts   (ou node boutique.ts avec Node 23.6 et plus)
export {};

function verifier(condition: boolean, message: string): void {
  if (!condition) throw new Error('Verification echouee : ' + message);
}

// ---------- Factory : creer la livraison ----------

interface Livraison {
  nom(): string;
  frais(): number;
}

class LivraisonStandard implements Livraison {
  nom(): string { return 'Standard'; }
  frais(): number { return 4.9; }
}

class LivraisonExpress implements Livraison {
  nom(): string { return 'Express'; }
  frais(): number { return 9.9; }
}

class PointRelais implements Livraison {
  nom(): string { return 'Point relais'; }
  frais(): number { return 2.9; }
}

// Le quatrieme moyen de livraison, ajoute apres coup : une classe de plus
class LivraisonVelo implements Livraison {
  nom(): string { return 'Coursier a velo'; }
  frais(): number { return 6.5; }
}

class FabriqueLivraison {
  static creer(type: string): Livraison {
    switch (type) {
      case 'standard': return new LivraisonStandard();
      case 'express': return new LivraisonExpress();
      case 'relais': return new PointRelais();
      case 'velo': return new LivraisonVelo(); // le seul cas ajoute
      default: throw new Error(`Livraison inconnue : ${type}`);
    }
  }
}

// ---------- Strategy : calculer le montant ----------

interface Tarification {
  appliquer(total: number): number;
}

class TarifNormal implements Tarification {
  appliquer(total: number): number { return total; }
}

class TarifPremium implements Tarification {
  appliquer(total: number): number { return total * 0.9; }
}

class TarifEntreprise implements Tarification {
  appliquer(total: number): number { return total * 0.8; }
}

// ---------- Observer : prevenir quand l'etat change ----------

interface Abonne {
  notifier(etat: string): void;
}

class EnvoiEmail implements Abonne {
  envoyes: string[] = [];
  notifier(etat: string): void {
    this.envoyes.push(`E-mail : votre commande est ${etat}`);
  }
}

class MiseAJourStock implements Abonne {
  mouvements = 0;
  notifier(etat: string): void {
    if (etat === 'payee') this.mouvements += 1;
  }
}

// Le troisieme abonne, ajoute apres coup : aucune classe existante n'a change
class Journal implements Abonne {
  lignes: string[] = [];
  notifier(etat: string): void {
    this.lignes.push(etat);
  }
}

// ---------- Singleton : les parametres de la boutique ----------

class Parametres {
  private static instance?: Parametres;
  devise = 'EUR';

  private constructor() {}

  static getInstance(): Parametres {
    if (!Parametres.instance) {
      Parametres.instance = new Parametres();
    }
    return Parametres.instance;
  }
}

// ---------- La commande assemble le tout ----------

class Commande {
  private abonnes: Abonne[] = [];
  private etat = 'creee';
  private totalArticles: number;
  private tarification: Tarification;
  private livraison: Livraison;

  constructor(totalArticles: number, tarification: Tarification, livraison: Livraison) {
    this.totalArticles = totalArticles;
    this.tarification = tarification;
    this.livraison = livraison;
  }

  abonner(abonne: Abonne): void {
    this.abonnes.push(abonne);
  }

  changerEtat(etat: string): void {
    this.etat = etat;
    for (const abonne of this.abonnes) abonne.notifier(etat);
  }

  getEtat(): string {
    return this.etat;
  }

  // La commande ne sait ni quelle remise ni quelle livraison : elle delegue
  montant(): number {
    const brut = this.tarification.appliquer(this.totalArticles) + this.livraison.frais();
    return Math.round(brut * 100) / 100; // arrondi au centime
  }

  resume(): string {
    const devise = Parametres.getInstance().devise;
    return `${this.montant()} ${devise}, livraison ${this.livraison.nom()}`;
  }
}

// ---------- Le programme principal ----------

const email = new EnvoiEmail();
const stock = new MiseAJourStock();
const journal = new Journal();

const commande = new Commande(100, new TarifPremium(), FabriqueLivraison.creer('express'));
commande.abonner(email);
commande.abonner(stock);
commande.abonner(journal);

console.log(commande.resume()); // 99.9 EUR, livraison Express

commande.changerEtat('payee');
commande.changerEtat('expediee');
console.log(email.envoyes);

verifier(commande.montant() === 99.9, 'premium et express : 90 + 9.90');
verifier(new Commande(100, new TarifNormal(), FabriqueLivraison.creer('relais')).montant() === 102.9, 'normal et relais');
verifier(new Commande(100, new TarifEntreprise(), FabriqueLivraison.creer('velo')).montant() === 86.5, 'entreprise et velo');
verifier(email.envoyes.length === 2, 'deux e-mails');
verifier(stock.mouvements === 1, 'le stock ne bouge qu au paiement');
verifier(journal.lignes.join(',') === 'payee,expediee', 'le journal recoit tout');
verifier(commande.getEtat() === 'expediee', 'etat final');
verifier(Parametres.getInstance() === Parametres.getInstance(), 'une seule instance');

let refusee = false;
try {
  FabriqueLivraison.creer('drone');
} catch {
  refusee = true;
}
verifier(refusee, 'livraison inconnue');
console.log('TP5 boutique : OK');
