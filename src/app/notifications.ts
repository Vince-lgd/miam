import { Service, signal } from '@angular/core';

export interface Notification {
  texte: string;
  action?: {
    libelle: string;
    executer: () => void;
  };
}

@Service()
export class Notifications {
  private readonly _courante = signal<Notification | null>(null);
  readonly courante = this._courante.asReadonly();

  private minuteur?: ReturnType<typeof setTimeout>;

  afficher(notification: Notification, duree = 5000) {
    clearTimeout(this.minuteur);
    this._courante.set(notification);
    this.minuteur = setTimeout(() => this._courante.set(null), duree);
  }

  fermer() {
    clearTimeout(this.minuteur);
    this._courante.set(null);
  }
}
