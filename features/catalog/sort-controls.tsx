'use client';

import { usePathname, useRouter } from 'next/navigation';
import { startTransition } from 'react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChipRadioGroup } from '@/features/catalog/filter-chips';
import { DEFAULT_SORT, SORT_OPTIONS, toSearchParams } from '@/lib/catalog';
import type { CatalogFilters } from '@/types/catalog';

/** Lien de tri : garde les filtres actifs et revient à la première page. */
function buildSortHref(
  params: URLSearchParams,
  pathname: string,
  value: string,
): string {
  const next = new URLSearchParams(params.toString());
  next.delete('page');
  if (value === DEFAULT_SORT) {
    next.delete('tri');
  } else {
    next.set('tri', value);
  }
  return next.size ? `${pathname}?${next}` : pathname;
}

const CHIP_OPTIONS = SORT_OPTIONS.map((option) => ({
  id: option.value,
  label: option.label,
}));

/**
 * Barre de tri. La logique est celle de `products-sort-select.tsx` (YNS) — le tri actif
 * vient du serveur, pas de `useSearchParams()` — et l'habillage celui d'interior.
 */
export function SortChips({ active }: { active: CatalogFilters }) {
  const params = toSearchParams(active);
  const pathname = usePathname();
  const router = useRouter();
  const current = params.get('tri') ?? DEFAULT_SORT;

  return (
    <ChipRadioGroup
      label="Trier les produits"
      options={CHIP_OPTIONS}
      value={current}
      onSelect={(value) => {
        // `startTransition` : l'ancienne grille reste à l'écran le temps de la réponse,
        // donc les cartes glissent vers leur nouvelle place au lieu de clignoter.
        startTransition(() => router.push(buildSortHref(params, pathname, value)));
      }}
    />
  );
}

/** Tri compact pour les petits écrans, où la colonne de filtres est repliée. */
export function SortSelect({ active }: { active: CatalogFilters }) {
  const params = toSearchParams(active);
  const pathname = usePathname();
  const router = useRouter();
  const current = params.get('tri') ?? DEFAULT_SORT;

  return (
    <Select
      value={current}
      onValueChange={(value) =>
        startTransition(() => router.push(buildSortHref(params, pathname, value)))
      }
    >
      <SelectTrigger size="sm" className="w-auto min-w-36" aria-label="Trier les produits">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
