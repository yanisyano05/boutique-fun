'use client';

import { SlidersHorizontalIcon } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { startTransition, useState } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { ChipRadioGroup, ChipToggleGroup } from '@/features/catalog/filter-chips';
import { FILTER_KEYS, toSearchParams } from '@/lib/catalog';
import { formatMoney } from '@/lib/money';
import type { CatalogFacets, CatalogFilters } from '@/types/catalog';

/** Pas du curseur de prix : 5 € en unités mineures. */
const PRICE_STEP = 500;

/** Première pastille de chaque groupe à choix unique : l'état « aucun filtre ». */
const ALL_OPTION = { id: '', label: 'Tous' };

interface FilterProps {
  facets: CatalogFacets;
  active: CatalogFilters;
}

/**
 * Contrôles de filtre, repris de `components/sections/product-filters.tsx` (YNS, MIT)
 * pour la logique, et d'interior pour l'habillage : mêmes pastilles que la barre de tri,
 * donc la même pastille qui glisse d'une option à l'autre.
 * Les filtres actifs viennent du serveur par `active`, pas de `useSearchParams()`.
 */
function FilterControls({ facets, active }: FilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = toSearchParams(active);

  const selectedColors = params.get('couleur')?.split(',').filter(Boolean) ?? [];
  const [priceRange, setPriceRange] = useState<[number, number]>([
    Number(params.get('prixMin')) || facets.priceMin,
    Number(params.get('prixMax')) || facets.priceMax,
  ]);

  const commit = (mutate: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(params.toString());
    mutate(next);
    // Un filtre qui se resserre peut vider la page courante : on repart de la première.
    next.delete('page');
    startTransition(() => {
      router.push(next.size ? `${pathname}?${next}` : pathname);
    });
  };

  const setSingle = (key: string, value: string) =>
    commit((next) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });

  const toggleColor = (color: string, checked: boolean) => {
    const nextColors = checked
      ? [...new Set([...selectedColors, color])]
      : selectedColors.filter((value) => value !== color);
    commit((next) => {
      if (nextColors.length) next.set('couleur', nextColors.join(','));
      else next.delete('couleur');
    });
  };

  const commitPrice = ([min, max]: number[]) =>
    commit((next) => {
      if (min > facets.priceMin) next.set('prixMin', String(min));
      else next.delete('prixMin');
      if (max < facets.priceMax) next.set('prixMax', String(max));
      else next.delete('prixMax');
    });

  const clearAll = () => {
    setPriceRange([facets.priceMin, facets.priceMax]);
    commit((next) => {
      for (const key of FILTER_KEYS) next.delete(key);
    });
  };

  const hasActiveFilters = FILTER_KEYS.some((key) => params.has(key));
  const toOptions = (values: string[]) =>
    values.map((value) => ({ id: value, label: value }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-foreground">Filtres</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Tout effacer
          </button>
        )}
      </div>

      <Accordion
        type="multiple"
        defaultValue={['categories']}
        className="w-full rounded-xl border border-border px-4"
      >
        <AccordionItem value="categories">
          <AccordionTrigger className="text-sm">Catégories</AccordionTrigger>
          <AccordionContent>
            <ChipRadioGroup
              label="Filtrer par catégorie"
              options={[ALL_OPTION, ...toOptions(facets.categories)]}
              value={params.get('categorie') ?? ''}
              onSelect={(value) => setSingle('categorie', value)}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="collections">
          <AccordionTrigger className="text-sm">Collections</AccordionTrigger>
          <AccordionContent>
            <ChipRadioGroup
              label="Filtrer par collection"
              options={[ALL_OPTION, ...toOptions(facets.collections)]}
              value={params.get('collection') ?? ''}
              onSelect={(value) => setSingle('collection', value)}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="couleur">
          <AccordionTrigger className="text-sm">Couleur</AccordionTrigger>
          <AccordionContent>
            <ChipToggleGroup
              label="Filtrer par couleur"
              options={toOptions(facets.colors)}
              values={selectedColors}
              onToggle={toggleColor}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="prix">
          <AccordionTrigger className="text-sm">Prix</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 px-2 pt-1">
              <Slider
                value={priceRange}
                min={facets.priceMin}
                max={facets.priceMax}
                step={PRICE_STEP}
                minStepsBetweenThumbs={1}
                onValueChange={(value) => setPriceRange([value[0], value[1]])}
                onValueCommit={commitPrice}
                aria-label="Fourchette de prix"
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground tabular-nums">
                <span>{formatMoney(priceRange[0])}</span>
                <span>{formatMoney(priceRange[1])}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

/** Colonne de filtres, visible à partir de `lg`. */
export function CatalogFiltersSidebar(props: FilterProps) {
  return (
    <aside className="hidden lg:block">
      <FilterControls {...props} />
    </aside>
  );
}

/** Même jeu de filtres dans un tiroir, en dessous de `lg`. */
export function CatalogFiltersMobile(props: FilterProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <SlidersHorizontalIcon className="size-4" aria-hidden="true" />
          Filtres
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-sm">
        <SheetHeader>
          <SheetTitle>Filtres</SheetTitle>
          <SheetDescription className="sr-only">
            Affiner la liste des produits par catégorie, collection, couleur et prix.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4 pb-6">
          <FilterControls {...props} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
