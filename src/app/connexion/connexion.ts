import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Authentification } from '../authentification';
import { messageErreur } from '../erreurs';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private readonly auth = inject(Authentification);
  private readonly router = inject(Router);
  readonly motDePasseVisible = signal(false);

  readonly formulaire = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required],
  });

  readonly erreur = signal<string | null>(null);
  readonly envoiEnCours = signal(false);

  async seConnecter() {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    this.envoiEnCours.set(true);
    this.erreur.set(null);
    const { email, motDePasse } = this.formulaire.getRawValue();
    try {
      await this.auth.connecter(email, motDePasse);
      await this.router.navigateByUrl('/');
    } catch (e) {
      this.erreur.set(messageErreur(e));
    } finally {
      this.envoiEnCours.set(false);
    }
  }
}
