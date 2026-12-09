import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, DOCUMENT } from '@angular/common';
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
  private readonly document = inject(DOCUMENT);

  readonly invitation = signal<Invitation | null>(null);
  readonly erreur = signal<string | null>(null);
  readonly copie = signal(false);

  readonly lien = computed(() => {
    const invitation = this.invitation();
    return invitation ? `${this.document.location.origin}/inscription?code=${invitation.code}` : null;
  });

  readonly partageDisponible = 'share' in navigator;

  async generer() {
    this.erreur.set(null);
    this.copie.set(false);
    try {
      this.invitation.set(await this.auth.genererInvitation());
    } catch (e) {
      this.erreur.set(messageErreur(e));
    }
  }

  async partager() {
    const lien = this.lien();
    if (!lien) return;
    try {
      await navigator.share({
        title: 'miam',
        text: 'Rejoins notre liste de courses sur miam !',
        url: lien,
      });
    } catch {
      // L'utilisateur a fermé le menu de partage : rien à faire.
    }
  }

  async copierLien() {
    const lien = this.lien();
    if (!lien) return;
    await navigator.clipboard.writeText(lien);
    this.copie.set(true);
  }
}
