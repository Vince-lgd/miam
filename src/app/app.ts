import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Authentification } from './authentification';
import { PanneauInvitation } from './panneau-invitation/panneau-invitation';
import { Toast } from './toast/toast';
import { AffichageInvitation } from './affichage-invitation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, PanneauInvitation, Toast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('miam');

  protected readonly auth = inject(Authentification);
  protected readonly invitation = inject(AffichageInvitation);
  private readonly router = inject(Router);

  async seDeconnecter() {
    this.invitation.fermer();
    await this.auth.deconnecter();
    await this.router.navigateByUrl('/connexion');
  }
}
