export type Categorie = 'ALIMENTATION' | 'ENTRETIEN' | 'HYGIENE' | 'AUTRE';

export interface Article {
  id: string;
  nom: string;
  achete: boolean;
  quantite: number;
  categorie: Categorie;
}
