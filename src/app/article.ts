export type Categorie = 'ALIMENTATION' | 'ENTRETIEN' | 'HYGIENE' | 'AUTRE';

export const CATEGORIES: { valeur: Categorie, libelle: string }[] = [
  { valeur: 'ALIMENTATION', libelle: 'Alimentation' },
  { valeur: 'ENTRETIEN', libelle: 'Entretien' },
  { valeur: 'HYGIENE', libelle: 'Hygiène' },
  { valeur: 'AUTRE', libelle: 'Autre' },
];

export interface Article {
  id: string;
  nom: string;
  achete: boolean;
  quantite: number;
  categorie: Categorie;
}
