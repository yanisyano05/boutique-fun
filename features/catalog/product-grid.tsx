'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { ProductCard } from '@/features/catalog/product-card';
import type { CatalogProduct } from '@/types/catalog';

/**
 * Réorganisation des cartes reprise de `components/interior/filter-grid.tsx` (@interior) :
 * mêmes ressorts, même `AnimatePresence mode="popLayout"`, même entrée et même sortie.
 * Seule la grille change : celle d'interior est à hauteur fixe et scrollable, la nôtre
 * garde la mise en page de la boutique : deux colonnes jusqu'à `xl`, trois au-delà.
 */
const MOVE = { type: 'spring', stiffness: 260, damping: 34, mass: 0.8 } as const;
const EASE = [0.23, 1, 0.32, 1] as const;
const LEAVE = { duration: 0.14, ease: [0.4, 0, 1, 1] } as const;
const INSTANT = { duration: 0 } as const;

export function ProductGrid({ products }: { products: CatalogProduct[] }) {
  const reduced = useReducedMotion();
  const step = reduced ? INSTANT : { layout: MOVE, duration: 0.2, ease: EASE };
  const leave = reduced ? INSTANT : LEAVE;

  // Deux cartes par ligne dès le mobile : gouttière resserrée en dessous de `sm`,
  // sinon les 32 px d'écart mangent la largeur utile des cartes.
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-8 xl:grid-cols-3">
      <AnimatePresence initial={false} mode="popLayout">
        {products.map((product, index) => (
          <motion.li
            key={product.id}
            layout={reduced ? false : 'position'}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98, transition: leave }}
            transition={step}
            className="min-w-0"
          >
            <ProductCard product={product} priority={index === 0} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
