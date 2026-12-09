import { Component, inject, signal, input, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Authentification, DemandeInscription } from '../authentification';
import { messageErreur } from '../erreurs';

type Mode = 'creer' | 'rejoindre';

@Component({
  selector: 'app-inscription',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription implements OnInit {
  readonly code = input<string>();

  private readonly auth = inject(Authentification);
  private readonly router = inject(Router);
  readonly motDePasseVisible = signal(false);

  ngOnInit() {
  const code = this.code();
  if (code) {
    this.formulaire.patchValue({ mode: 'rejoindre', codeInvitation: code.toUpperCase() });
  }
}

  readonly formulaire = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', [Validators.required, Validators.minLength(12)]],
    mode: ['creer' as Mode],
    nomFoyer: ['', Validators.maxLength(50)],
    codeInvitation: ['', Validators.pattern(/^[A-HJ-NP-Za-hj-np-z2-9]{8}$/)],  });

  readonly mode = toSignal(this.formulaire.controls.mode.valueChanges, {
    initialValue: 'creer' as Mode,
  });
  readonly erreur = signal<string | null>(null);
  readonly envoiEnCours = signal(false);

  async sInscrire() {
    this.erreur.set(null);
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse, mode, nomFoyer, codeInvitation } = this.formulaire.getRawValue();
    if (mode === 'creer' && !nomFoyer.trim()) {
      this.erreur.set('Donnez un nom à votre foyer.');
      return;
    }
    if (mode === 'rejoindre' && !codeInvitation.trim()) {
      this.erreur.set("Saisissez le code d'invitation.");
      return;
    }

    const demande: DemandeInscription =
      mode === 'creer' ? { email, motDePasse, nomFoyer } : { email, motDePasse, codeInvitation };

    this.envoiEnCours.set(true);
    try {
      await this.auth.inscrire(demande);
      await this.router.navigateByUrl('/');
    } catch (e) {
      this.erreur.set(messageErreur(e));
    } finally {
      this.envoiEnCours.set(false);
    }
  }
}
