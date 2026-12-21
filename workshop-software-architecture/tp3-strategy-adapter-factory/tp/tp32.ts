// Le prestataire impose son API (on ne peut pas la modifier)
// 0 === success

export class SmsFlash {
  envoyer(numero: string, texte: string): number {
    return numero ? 0 : 1;
  }
}

// Ce dont notre metier a besoin (defini par nous)

export interface Notificateur {
  prevenir(membre: string, message: string): void;
}

// L'ADAPTER: traduit notre besoin vers l'API imposee

export class NotificateurSms implements Notificateur {
  private client!: SmsFlash;
  private numeroDe!: (membre: string) => string;

  constructor(client: SmsFlash, numeroDe: (membre: string) => string) {
    this.client = client;
    this.numeroDe = numeroDe;
  }

  prevenir(membre: string, message: string) {
    const code = this.client.envoyer(this.numeroDe(membre), message);
    if (code !== 0) throw new Error("SMS non envoye");
  }
}

