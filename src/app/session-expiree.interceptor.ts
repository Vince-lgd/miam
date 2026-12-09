import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Authentification } from './authentification';

export const sessionExpireeInterceptor: HttpInterceptorFn = (requete, suivant) => {
  const auth = inject(Authentification);
  const router = inject(Router);

  return suivant(requete).pipe(
    catchError((erreur) => {
      const sessionPerdue =
        erreur instanceof HttpErrorResponse &&
        erreur.status === 401 &&
        !requete.url.startsWith('/api/auth/');

      if (sessionPerdue) {
        auth.oublierSession();
        router.navigateByUrl('/connexion');
      }
      return throwError(() => erreur);
    }),
  );
};
