import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive ,RouterOutlet } from '@angular/router';
import { Authentification } from './authentification';
import { PanneauInvitation } from './panneau-invitation/panneau-invitation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, PanneauInvitation],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('miam');

  protected readonly auth = inject(Authentification);
  private readonly router = inject(Router);

  async seDeconnecter() {
    await this.auth.deconnecter();
    await this.router.navigateByUrl('/connexion');
  }
}
