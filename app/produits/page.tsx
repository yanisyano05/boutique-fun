import type { Metadata } from 'next';

import { BRAND } from '@/data/shop';
import {
  CatalogFiltersMobile,
  CatalogFiltersSidebar,
} from '@/features/catalog/catalog-filters';
import { ListingPagination } from '@/features/catalog/listing-pagination';
import { ProductGrid } from '@/features/catalog/product-grid';
import { SortChips, SortSelect } from '@/features/catalog/sort-controls';
import { getCatalogPage, getFacets } from '@/lib/catalog';
import type { CatalogFilters } from '@/types/catalog';

export const metadata: Metadata = {
  title: `Tous les produits — ${BRAND.name}`,
  description: `Parcourez toute la collection ${BRAND.name} : sacs, petite maroquinerie et ceintures en cuir à tannage végétal.`,
};

type SearchParams = Record<string, string | string[] | undefined>;

/** Un paramètre d'URL peut arriver en double (`?q=a&q=b`) : on ne garde que le premier. */
function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProduitsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const filters: CatalogFilters = {
    categorie: first(params.categorie),
    collection: first(params.collection),
    couleur: first(params.couleur),
    prixMin: first(params.prixMin),
    prixMax: first(params.prixMax),
    q: first(params.q),
    tri: first(params.tri),
    page: first(params.page),
  };

  const facets = getFacets();
  const { items, currentPage, totalPages, totalCount } = getCatalogPage(filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
          Tous les produits
        </h1>
        <p className="mt-2 text-muted-foreground">
          {filters.q
            ? `${totalCount} résultat${totalCount > 1 ? 's' : ''} pour « ${filters.q} »`
            : 'Parcourez toute la collection'}
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
        <CatalogFiltersSidebar facets={facets} active={filters} />

        <div>
          {/* Barre compacte sous `lg` : bouton Filtres et menu de tri. */}
          <div className="mb-8 flex items-center justify-between gap-3 lg:hidden">
            <CatalogFiltersMobile facets={facets} active={filters} />
            <SortSelect active={filters} />
          </div>

          {/* Barre de bureau : les filtres vivent dans la colonne de gauche. */}
          <div className="mb-8 hidden flex-wrap items-center gap-3 lg:flex">
            <span className="text-sm text-muted-foreground">Trier par :</span>
            <SortChips active={filters} />
          </div>

          {items.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-lg text-muted-foreground">
                Aucun produit ne correspond à ces filtres.
              </p>
            </div>
          ) : (
            <>
              <ProductGrid products={items} />
              <ListingPagination
                basePath="/produits"
                currentPage={currentPage}
                totalPages={totalPages}
                filters={filters}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
