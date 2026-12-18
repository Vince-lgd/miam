# miam

![CI](https://github.com/Vince-lgd/miam/actions/workflows/ci.yml/badge.svg)

Application de liste de courses partagée par foyer, installable sur téléphone (PWA). Chaque membre d'un foyer voit et modifie la même liste, depuis son propre appareil.

**Démo en ligne : [miam-courses.vercel.app](https://miam-courses.vercel.app)** (créez un compte pour tester : vous aurez votre propre foyer)

L'API Java / Spring Boot est dans le dépôt [miam-api](https://github.com/Vince-lgd/miam-api).

Projet personnel réalisé pour apprendre Angular en venant de Vue.js : chaque fonctionnalité a servi à mettre en pratique une notion du framework.

## Stack technique

| Domaine                | Technologies                                                                    |
| ---------------------- | ------------------------------------------------------------------------------- |
| Framework              | Angular 22 (composants standalone, signals), TypeScript 6                       |
| Programmation réactive | RxJS 7                                                                          |
| Formulaires            | Reactive Forms typés                                                            |
| PWA                    | Angular Service Worker, manifeste web (installable sur l'écran d'accueil)       |
| Back-end               | API REST Java / Spring Boot ([miam-api](https://github.com/Vince-lgd/miam-api)) |
| Recettes               | API [DummyJSON](https://dummyjson.com) (données de démonstration)               |
| Déploiement            | Vercel                                                                          |

## Fonctionnalités

- **Comptes** : inscription et connexion. À l'inscription, on crée un nouveau foyer ou on rejoint un foyer existant avec un code d'invitation
- **Invitation** : génération d'un lien d'invitation, à partager avec le menu de partage du téléphone ou à copier. Le code est pré-rempli à l'ouverture du lien
- **Liste partagée** : ajout d'articles par catégorie (Alimentation, Entretien, Hygiène, Autre), quantités, cases à cocher, suppression
- **Organisation** : articles à acheter regroupés par catégorie, section « Dans le panier », vidage du panier en un clic
- **Annulation** : chaque suppression peut être annulée depuis une notification
- **Synchronisation** : la liste se rafraîchit toutes les 30 secondes et au retour sur l'application, pour voir les ajouts des autres membres du foyer
- **Recettes** : recherche instantanée, page de détail, ajout des ingrédients à la liste en un clic

## Notions Angular mises en pratique

- Composants standalone, signals, `computed` et `effect`
- Control flow : `@if`, `@for`, `@empty`
- Communication parent / enfant avec `input()` et `output()`
- Isolation des styles par composant et `:host`
- Services et injection de dépendances, état protégé avec `asReadonly()`
- `HttpClient`, Observables et intercepteur fonctionnel
- RxJS : `debounceTime`, `distinctUntilChanged`, `switchMap`, `catchError`, `forkJoin`, `finalize`, `takeUntilDestroyed`
- Formulaires réactifs typés (`NonNullableFormBuilder`) et validateurs
- Routing : lazy loading, guards, paramètres de route liés aux inputs (`withComponentInputBinding`), titres de page
- `provideAppInitializer` pour restaurer la session au démarrage
- Service worker et PWA
- Locale `fr-FR` pour les dates

## Sécurité côté front

- **Session par cookie `HttpOnly`** : aucun jeton ni donnée de connexion stockés dans le navigateur
- **Protection CSRF** : jeton récupéré au démarrage, puis renvoyé automatiquement par `HttpClient` dans l'en-tête `X-XSRF-TOKEN`
- **Session expirée** : un intercepteur détecte les réponses `401`, vide l'état local et renvoie vers la page de connexion
- **Guards** : pages réservées aux utilisateurs connectés, ou aux visiteurs. Ils servent l'expérience utilisateur : la vraie protection des données est assurée par l'API
- **En-têtes HTTP** (configurés dans Vercel) : Content Security Policy stricte (`script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
- **Messages d'erreur** : traduits en messages clairs en français, sans jamais afficher de détail technique

## Architecture

```mermaid
flowchart LR
    A[Navigateur / PWA] -- HTTPS --> B[Vercel<br/>front Angular]
    B -- réécriture /api --> C[Render<br/>miam-api]
    C -- JDBC + TLS --> D[(Neon<br/>PostgreSQL)]
```

Le front appelle toujours l'API sur `/api`, à la même origine que l'application : pas de CORS, et des cookies qui fonctionnent sur tous les navigateurs, Safari compris.

- **En local** : `proxy.conf.json` redirige `/api` vers l'API sur `http://localhost:8080`
- **En production** : `vercel.json` redirige `/api` vers l'API hébergée sur Render, et toutes les autres routes vers `index.html` pour le routing Angular

Organisation du code :

```text
src/app/
├── authentification.ts            Session, connexion, inscription, invitations
├── auth-guards.ts                 Accès réservé aux connectés ou aux visiteurs
├── session-expiree.interceptor.ts Redirection vers la connexion si la session expire
├── liste-courses.ts               État de la liste (signals) et appels à l'API
├── recettes.ts                    Recherche de recettes (DummyJSON)
├── erreurs.ts                     Messages d'erreur en français
├── notifications.ts, toast/       Notifications avec action « Annuler »
├── connexion/, inscription/       Pages d'authentification
├── shopping-list/, shopping-item/ Liste de courses
├── panneau-invitation/            Génération et partage du lien d'invitation
└── idees-recettes/, detail-recette/ Recettes
```

## Lancer le projet en local

Prérequis : Node.js (version LTS), et l'API [miam-api](https://github.com/Vince-lgd/miam-api) lancée en local sur le port 8080.

```bash
npm install
npm start
```

L'application est ensuite disponible sur http://localhost:4200. Le service worker n'est actif que dans le build de production (`npm run build`).

## Prochaines étapes

- Tests unitaires des services et des composants (Vitest)
- Formulaires pour enregistrer ses propres recettes
- Suggestions de recettes générées par IA à partir de la liste de courses

## Auteur

Vincent Lagarde — développeur full-stack (Angular et Java)
