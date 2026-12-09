import { Service, inject, signal, computed, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Article, Categorie } from './article';
import { Authentification } from './authentification';

const API = '/api/articles';

@Service()
export class ListeCourses {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(Authentification);

  private readonly _items = signal<Article[]>([]);
  readonly items = this._items.asReadonly();

  readonly aAcheter = computed(() => this._items().filter((a) => !a.achete));
  readonly dansLePanier = computed(() => this._items().filter((a) => a.achete));

  constructor() {
    effect(() => {
      if (this.auth.utilisateur()) {
        this.charger();
      } else {
        this._items.set([]);
      }
    });
  }

  ajouter(nom: string, categorie: Categorie = 'AUTRE') {
    const nomPropre = nom.trim();
    if (!nomPropre) return;
    this.http
      .post<Article>(API, { nom: nomPropre, categorie })
      .subscribe((cree) => this._items.update((liste) => [...liste, cree]));
  }

  changerQuantite(id: string, quantite: number) {
    if (quantite < 1) return;
    const article = this._items().find((a) => a.id === id);
    if (!article) return;
    this.enregistrer({ ...article, quantite });
  }

  basculer(id: string) {
    const article = this._items().find((a) => a.id === id);
    if (!article) return;
    this.enregistrer({ ...article, achete: !article.achete });
  }

  supprimer(id: string) {
    this.http
      .delete<void>(`${API}/${id}`)
      .subscribe(() => this._items.update((liste) => liste.filter((a) => a.id !== id)));
  }

  viderPanier() {
    this.dansLePanier().forEach((a) => this.supprimer(a.id));
  }

  private charger() {
    this.http.get<Article[]>(API).subscribe((articles) => this._items.set(articles));
  }

  private enregistrer(article: Article) {
    this.http
      .put<Article>(`${API}/${article.id}`, article)
      .subscribe((maj) =>
        this._items.update((liste) => liste.map((a) => (a.id === maj.id ? maj : a)))
      );
  }
}
