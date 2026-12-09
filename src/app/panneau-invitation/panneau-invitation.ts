import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Authentification, Invitation } from '../authentification';
import { messageErreur } from '../erreurs';

@Component({
  selector: 'app-panneau-invitation',
  imports: [DatePipe],
  templateUrl: './panneau-invitation.html',
  styleUrl: './panneau-invitation.css',
})
export class PanneauInvitation {
  private readonly auth = inject(Authentification);

  readonly invitation = signal<Invitation | null>(null);
  readonly erreur = signal<string | null>(null);
  readonly copie = signal(false);

  async generer() {
    this.erreur.set(null);
    this.copie.set(false);
    try {
      this.invitation.set(await this.auth.genererInvitation());
    } catch (e) {
      this.erreur.set(messageErreur(e));
    }
  }

  async copier() {
    const invitation = this.invitation();
    if (!invitation) return;
    await navigator.clipboard.writeText(invitation.code);
    this.copie.set(true);
  }
}
