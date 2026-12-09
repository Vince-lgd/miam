import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authentification } from './authentification';

export const connecteGuard: CanActivateFn = () => {
  const auth = inject(Authentification);
  const router = inject(Router);
  return auth.connecte() ? true : router.createUrlTree(['/connexion']);
};

export const visiteurGuard: CanActivateFn = () => {
  const auth = inject(Authentification);
  const router = inject(Router);
  return auth.connecte() ? router.createUrlTree(['/']) : true;
};
