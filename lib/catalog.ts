import { CATALOG } from '@/data/catalog';
import type {
  CatalogFacets,
  CatalogFilters,
  CatalogProduct,
} from '@/types/catalog';

/** Comme la grille YNS : 9 tient en trois rangs de trois. */
export const PRODUCTS_PER_PAGE = 9;

export const SORT_OPTIONS = [
  { value: 'en-avant', label: 'Mis en avant' },
  { value: 'nouveautes', label: 'Nouveautés' },
  { value: 'prix-asc', label: 'Prix croissant' },
  { value: 'prix-desc', label: 'Prix décroissant' },
  { value: 'nom', label: 'Nom : A–Z' },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]['value'];

export const DEFAULT_SORT: SortValue = 'en-avant';

/** Clés de filtre possédées par la boutique, effacées par « Tout effacer ». */
export const FILTER_KEYS = [
  'categorie',
  'collection',
  'couleur',
  'prixMin',
  'prixMax',
  'q',
] as const;

/** Les facettes viennent du catalogue lui-même : aucune liste à tenir à jour à côté. */
export function getFacets(products: CatalogProduct[] = CATALOG): CatalogFacets {
  const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'fr'));
  const prices = products.map((product) => product.price);

  return {
    categories: unique(products.map((product) => product.category)),
    collections: unique(products.map((product) => product.collection)),
    colors: unique(products.map((product) => product.color)),
    priceMin: prices.length ? Math.min(...prices) : 0,
    priceMax: prices.length ? Math.max(...prices) : 0,
  };
}

/** Entier borné : un paramètre d'URL est une saisie utilisateur, jamais un nombre sûr. */
function toBoundedInt(raw: string | undefined, fallback: number): number {
  const parsed = Number.parseInt(raw ?? '', 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalize(value: string): string {
  return value
    .toLocaleLowerCase('fr')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
}

export function filterProducts(
  filters: CatalogFilters,
  products: CatalogProduct[] = CATALOG,
): CatalogProduct[] {
  const colors = filters.couleur
    ? filters.couleur.split(',').filter(Boolean)
    : [];
  const priceMin = filters.prixMin ? toBoundedInt(filters.prixMin, 0) : null;
  const priceMax = filters.prixMax
    ? toBoundedInt(filters.prixMax, Number.MAX_SAFE_INTEGER)
    : null;
  const query = filters.q?.trim() ? normalize(filters.q.trim()) : null;

  return products.filter((product) => {
    if (filters.categorie && product.category !== filters.categorie) return false;
    if (filters.collection && product.collection !== filters.collection) return false;
    if (colors.length > 0 && !colors.includes(product.color)) return false;
    if (priceMin !== null && product.price < priceMin) return false;
    if (priceMax !== null && product.price > priceMax) return false;
    if (query && !normalize(`${product.name} ${product.category}`).includes(query)) {
      return false;
    }
    return true;
  });
}

export function sortProducts(
  products: CatalogProduct[],
  sort: string | undefined,
): CatalogProduct[] {
  const value = SORT_OPTIONS.some((option) => option.value === sort)
    ? (sort as SortValue)
    : DEFAULT_SORT;

  // `toSorted` : la liste d'entrée appartient à l'appelant, on ne la réordonne pas en place.
  switch (value) {
    case 'nouveautes':
      return products.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));
    case 'prix-asc':
      return products.toSorted((a, b) => a.price - b.price);
    case 'prix-desc':
      return products.toSorted((a, b) => b.price - a.price);
    case 'nom':
      return products.toSorted((a, b) => a.name.localeCompare(b.name, 'fr'));
    default:
      return products.toSorted((a, b) => a.featuredRank - b.featuredRank);
  }
}

export interface CatalogPage {
  items: CatalogProduct[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
}

/** Une page de la grille : filtre, tri, découpe. Page hors bornes ramenée dans les bornes. */
export function getCatalogPage(filters: CatalogFilters): CatalogPage {
  const matched = sortProducts(filterProducts(filters), filters.tri);
  const totalCount = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PRODUCTS_PER_PAGE));
  const currentPage = Math.min(
    Math.max(1, toBoundedInt(filters.page, 1)),
    totalPages,
  );
  const offset = (currentPage - 1) * PRODUCTS_PER_PAGE;

  return {
    items: matched.slice(offset, offset + PRODUCTS_PER_PAGE),
    currentPage,
    totalPages,
    totalCount,
  };
}

/** Paramètres actifs sous forme d'objet simple, pour reconstruire les liens. */
export function toSearchParams(filters: CatalogFilters): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  return params;
}
