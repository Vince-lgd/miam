import { Service, signal } from '@angular/core';

@Service()
export class AffichageInvitation {
  readonly ouvert = signal(false);

  basculer() {
    this.ouvert.update((visible) => !visible);
  }

  fermer() {
    this.ouvert.set(false);
  }
}
