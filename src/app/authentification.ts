import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface Utilisateur {
  id: string;
  email: string;
  nomFoyer: string;
}

export interface DemandeInscription {
  email: string;
  motDePasse: string;
  nomFoyer?: string;
  codeInvitation?: string;
}

export interface Invitation {
  code: string;
  expireLe: string;
}

@Injectable({ providedIn: 'root' })
export class Authentification {
  private readonly http = inject(HttpClient);

  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly connecte = computed(() => this._utilisateur() !== null);

  oublierSession(): void {
  this._utilisateur.set(null);
}

  async chargerSession(): Promise<void> {
  try {
    await firstValueFrom(this.http.get('/api/auth/csrf'));
    this._utilisateur.set(await firstValueFrom(this.http.get<Utilisateur>('/api/auth/moi')));
  } catch {
    this._utilisateur.set(null);
  }
}

  async connecter(email: string, motDePasse: string): Promise<void> {
    await firstValueFrom(this.http.post<void>('/api/auth/connexion', { email, motDePasse }));
    this._utilisateur.set(await firstValueFrom(this.http.get<Utilisateur>('/api/auth/moi')));
  }

  async inscrire(demande: DemandeInscription): Promise<void> {
    await firstValueFrom(this.http.post('/api/auth/inscription', demande));
    await this.connecter(demande.email, demande.motDePasse);
  }

  async deconnecter(): Promise<void> {
    await firstValueFrom(this.http.post<void>('/api/auth/deconnexion', {}));
    this._utilisateur.set(null);
    await firstValueFrom(this.http.get('/api/auth/csrf'));
  }

  genererInvitation(): Promise<Invitation> {
    return firstValueFrom(this.http.post<Invitation>('/api/foyer/invitation', {}));
  }
}
