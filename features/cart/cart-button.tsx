'use client';

import { ShoppingCartIcon } from 'lucide-react';

import { useCart } from '@/features/cart/cart-context';

/** Icône panier de l'en-tête, avec pastille de comptage. Reprise de YNS. */
export function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      className="relative rounded-full p-2 transition-colors hover:bg-secondary"
      aria-label={`Panier, ${itemCount} article${itemCount > 1 ? 's' : ''}`}
    >
      <ShoppingCartIcon className="size-6" aria-hidden="true" />
      {itemCount > 0 ? (
        <span
          aria-live="polite"
          className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-foreground text-xs text-background tabular-nums"
        >
          {itemCount}
        </span>
      ) : null}
    </button>
  );
}
