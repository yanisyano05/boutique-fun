import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { TooltipProvider } from '@/components/ui/tooltip';
import { CartDrawer } from '@/features/cart/cart-drawer';
import { CartProvider } from '@/features/cart/cart-context';
import { FavoritesProvider } from '@/features/catalog/favorites-context';

/**
 * Coquille de la boutique : en-tête, pied de page et panier. Volontairement posée
 * sur ce segment et non sur `app/layout.tsx`, pour laisser la fiche produit
 * existante inchangée. La déplacer d'un cran suffirait à l'étendre au site.
 */
export default function BoutiqueLayout({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>
      <CartProvider>
        <FavoritesProvider>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <CartDrawer />
        </FavoritesProvider>
      </CartProvider>
    </TooltipProvider>
  );
}
