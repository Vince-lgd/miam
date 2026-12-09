import { Routes } from '@angular/router';
import { ShoppingList } from './shopping-list/shopping-list';
import { idRecetteValideGuard } from './id-recette-valide-guard';
import { connecteGuard, visiteurGuard } from './auth-guards';

export const routes: Routes = [
  {
    path: 'connexion',
    loadComponent: () => import('./connexion/connexion').then((m) => m.Connexion),
    canActivate: [visiteurGuard],
    title: 'Connexion',
  },
  {
  path: 'inscription',
  loadComponent: () => import('./inscription/inscription').then((m) => m.Inscription),
  canActivate: [visiteurGuard],
  title: 'Créer un compte',
  },
  { path: '', component: ShoppingList, canActivate: [connecteGuard], title: 'Liste de courses' },
  {
    path: 'recettes',
    loadComponent: () => import('./idees-recettes/idees-recettes').then((m) => m.IdeesRecettes),
    title: 'Idées recettes',
  },
  {
    path: 'recettes/:id',
    loadComponent: () => import('./detail-recette/detail-recette').then((m) => m.DetailRecette),
    canActivate: [idRecetteValideGuard],
    title: 'Recette',
  },
  { path: '**', redirectTo: '' },
];
