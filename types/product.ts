export interface ProductColor {
  id: string;
  color: string;
  /**
   * Teinte réelle du tissu, en hexadécimal, pour la pastille de coloris.
   * Les photos sont des mises en scène : on ne peut pas en déduire la couleur.
   */
  swatch: string;
  imagesUrl: string[];
  sizes: string[];
}

/** Une section repliable sous la fiche : matières, coupe, livraison… */
export interface ProductDetail {
  id: string;
  title: string;
  body: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  category: string;
  description: string;
  /** Prix en centimes : <Price amount> attend des unités mineures, pas des euros. */
  price: number;
  /** Prix barré en centimes. Omis quand le produit n'est pas en promotion. */
  compareAtPrice?: number;
  /** Code ISO 4217, ex. 'EUR'. */
  currency: string;
  /** Locale BCP 47 utilisée pour le formatage monétaire, ex. 'fr-FR'. */
  locale: string;
  sizes: string[];
  colors: ProductColor[];
  /** Sections repliables affichées sous la fiche, en plus de la description. */
  details: ProductDetail[];
  rating?: number;
  reviewCount?: number;
}
