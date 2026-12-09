import { HttpErrorResponse } from '@angular/common/http';

export function messageErreur(e: unknown): string {
  if (e instanceof HttpErrorResponse) {
    if (e.status === 0) {
      return 'Impossible de joindre le serveur. Vérifiez votre connexion.';
    }
    const corps = e.error;
    if (corps?.erreurs) {
      return Object.values(corps.erreurs).join(' ');
    }
    if (corps?.detail) {
      return corps.detail;
    }
  }
  return 'Une erreur inattendue est survenue.';
}
