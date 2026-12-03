/**
 * Catalogue de la page boutique. Distinct de `Product` (types/product.ts), qui décrit
 * la fiche détaillée : une carte de grille n'a besoin que de l'essentiel.
 */
export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  /** Facette « Catégorie ». */
  category: string;
  /** Facette « Collection ». */
  collection: string;
  /** Facette « Couleur ». Teinte dominante, pas la liste des déclinaisons. */
  color: string;
  /** Prix en centimes, comme `Product.price`. */
  price: number;
  /** Prix barré en centimes. Absent hors promotion. */
  compareAtPrice?: number;
  /** 1 ou 2 images : la seconde, si elle existe, apparaît au survol de la carte. */
  images: string[];
  /** Date ISO d'ajout, pour le tri « Nouveautés ». */
  createdAt: string;
  /** Rang du tri « Mis en avant ». Plus petit = plus haut. */
  featuredRank: number;
  /** Destination de la carte. Une seule fiche existe, voir la note de feature. */
  href: string;
}

/** Facettes calculées à partir du catalogue, pour la colonne de filtres. */
export interface CatalogFacets {
  categories: string[];
  collections: string[];
  colors: string[];
  priceMin: number;
  priceMax: number;
}

/** Filtres actifs, lus dans les paramètres d'URL. */
export interface CatalogFilters {
  categorie?: string;
  collection?: string;
  /** Couleurs cochées, séparées par des virgules dans l'URL. */
  couleur?: string;
  prixMin?: string;
  prixMax?: string;
  q?: string;
  tri?: string;
  page?: string;
}

/** Une ligne du panier. Le panier vit en mémoire : pas de back-end. */
export interface CartLine {
  product: CatalogProduct;
  quantity: number;
}
