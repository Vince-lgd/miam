import { Component, inject, computed } from '@angular/core';
import { ShoppingItem } from '../shopping-item/shopping-item';
import { ListeCourses } from '../liste-courses';
import { CATEGORIES } from '../article';
import { PanneauInvitation } from '../panneau-invitation/panneau-invitation';
import { AffichageInvitation } from '../affichage-invitation';

@Component({
  imports: [ShoppingItem, PanneauInvitation],
  selector: 'app-shopping-list',
  styleUrl: './shopping-list.css',
  templateUrl: './shopping-list.html',
})
export class ShoppingList {
  protected readonly liste = inject(ListeCourses);
  protected readonly invitation = inject(AffichageInvitation);
  protected readonly categories = CATEGORIES;
  protected readonly groupes = computed(() =>
    CATEGORIES.map((c) => ({
      ...c,
      articles: this.liste.aAcheter().filter((a) => a.categorie === c.valeur),
    })).filter((g) => g.articles.length > 0)
  );

  ajouter(nom: string, valeur: string) {
    const categorie =CATEGORIES.find((c) => c.valeur === valeur)?.valeur ?? 'AUTRE';
    this.liste.ajouter(nom, categorie);
  }
}
