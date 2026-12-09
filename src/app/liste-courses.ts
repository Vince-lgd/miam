import { Service, inject, signal, computed, effect, DestroyRef } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { Article, Categorie } from './article';
import { Authentification } from './authentification';
import { Notifications } from './notifications';
import { messageErreur } from './erreurs';

const API = '/api/articles';

type Etat = 'chargement' | 'pret' | 'erreur';

@Service()
export class ListeCourses {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(Authentification);
  private readonly notifications = inject(Notifications);

  private readonly _items = signal<Article[]>([]);
  readonly items = this._items.asReadonly();

  private readonly _etat = signal<Etat>('chargement');
  readonly etat = this._etat.asReadonly();

  private readonly _serveurLent = signal(false);
  readonly serveurLent = this._serveurLent.asReadonly();

  readonly aAcheter = computed(() => this.trier(this._items().filter((a) => !a.achete)));
  readonly dansLePanier = computed(() => this.trier(this._items().filter((a) => a.achete)));

  constructor() {
    effect(() => {
      if (this.auth.utilisateur()) {
        this.charger();
      } else {
        this._items.set([]);
        this._etat.set('chargement');
      }
    });

    const document = inject(DOCUMENT);
    const rafraichirSiVisible = () => {
      if (document.visibilityState === 'visible' && this.auth.utilisateur()) {
        this.rafraichir();
      }
    };
    document.addEventListener('visibilitychange', rafraichirSiVisible);
    const intervalle = setInterval(rafraichirSiVisible, 30_000);

    inject(DestroyRef).onDestroy(() => {
      document.removeEventListener('visibilitychange', rafraichirSiVisible);
      clearInterval(intervalle);
    });
  }

  charger() {
    this._etat.set('chargement');
    this._serveurLent.set(false);
    const minuteur = setTimeout(() => this._serveurLent.set(true), 3000);

    this.http
      .get<Article[]>(API)
      .pipe(finalize(() => clearTimeout(minuteur)))
      .subscribe({
        next: (articles) => {
          this._items.set(articles);
          this._etat.set('pret');
        },
        error: () => this._etat.set('erreur'),
      });
  }

  ajouter(nom: string, categorie: Categorie = 'AUTRE') {
    const nomPropre = nom.trim();
    if (!nomPropre) return;
    this.http.post<Article>(API, { nom: nomPropre, categorie }).subscribe({
      next: (cree) => this._items.update((liste) => [...liste, cree]),
      error: (e) => this.signaler("L'article n'a pas été ajouté.", e),
    });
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
    this.http.delete<void>(`${API}/${id}`).subscribe({
      next: () => this._items.update((liste) => liste.filter((a) => a.id !== id)),
      error: (e) => this.signaler("L'article n'a pas été supprimé.", e),
    });
  }

  viderPanier() {
    this.dansLePanier().forEach((a) => this.supprimer(a.id));
  }

  private rafraichir() {
    this.http.get<Article[]>(API).subscribe({
      next: (articles) => {
        this._items.set(articles);
        this._etat.set('pret');
      },
      error: () => {},
    });
  }

  private enregistrer(article: Article) {
    this.http.put<Article>(`${API}/${article.id}`, article).subscribe({
      next: (maj) => this._items.update((liste) => liste.map((a) => (a.id === maj.id ? maj : a))),
      error: (e) => this.signaler("La modification n'a pas été enregistrée.", e),
    });
  }

  private signaler(texte: string, erreur: unknown) {
    this.notifications.afficher({ texte: `${texte} ${messageErreur(erreur)}` });
  }

  private trier(articles: Article[]): Article[] {
    return [...articles].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  }
}
