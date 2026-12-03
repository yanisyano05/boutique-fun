'use client';

import { ShoppingBagIcon } from 'lucide-react';
import type { MouseEvent } from 'react';

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useCart } from '@/features/cart/cart-context';
import type { CatalogProduct } from '@/types/catalog';

/**
 * Ajout express depuis la grille, repris de `components/quick-add-button.tsx` (YNS, MIT).
 * Le bouton vit dans un lien : sans `preventDefault`, le clic naviguerait aussi.
 */
export function QuickAddButton({ product }: { product: CatalogProduct }) {
  const { addItem } = useCart();

  const handleClick = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    addItem(product);
  };

  return (
    <Tooltip>
      <TooltipTrigger
        onClick={handleClick}
        aria-label={`Ajouter ${product.name} au panier`}
        className="absolute bottom-3 left-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-background/80 opacity-100 backdrop-blur-sm transition-all hover:scale-110 hover:bg-background active:scale-95 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <ShoppingBagIcon className="size-3.5" aria-hidden="true" />
      </TooltipTrigger>
      <TooltipContent side="top" className="text-xs">
        Ajouter au panier
      </TooltipContent>
    </Tooltip>
  );
}
