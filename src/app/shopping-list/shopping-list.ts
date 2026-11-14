import { Component, inject } from '@angular/core';
import { ShoppingItem } from '../shopping-item/shopping-item';
import { ListeCourses } from '../liste-courses';
import { CATEGORIES } from '../article';


@Component({
  imports: [ShoppingItem],
  selector: 'app-shopping-list',
  styleUrl: './shopping-list.css',
  templateUrl: './shopping-list.html',
})
export class ShoppingList {
  protected readonly liste = inject(ListeCourses);
  protected readonly categories = CATEGORIES;

  ajouter(nom: string, valeur: string) {
    const categorie =CATEGORIES.find((c) => c.valeur === valeur)?.valeur ?? 'AUTRE';
    this.liste.ajouter(nom, categorie);
  }
}
