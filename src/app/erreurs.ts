import { HttpErrorResponse } from '@angular/common/http';

export function messageErreur(e: unknown): string {
  if (!(e instanceof HttpErrorResponse)) {
    return 'Une erreur inattendue est survenue.';
  }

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

  if (e.status === 401) {
    return 'Votre session a expiré. Reconnectez-vous.';
  }
  if (e.status >= 500) {
    return 'Le serveur ne répond pas pour le moment. Réessayez dans un instant.';
  }
  return 'Une erreur inattendue est survenue.';
}
