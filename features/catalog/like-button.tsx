'use client';

import { HeartIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { MouseEvent } from 'react';

import { useFavorites } from '@/features/catalog/favorites-context';
import type { CatalogProduct } from '@/types/catalog';

/** Même ressort que les pastilles de filtre, pour que tout le bloc batte au même rythme. */
const CELL = { type: 'spring', stiffness: 520, damping: 34, mass: 0.45 } as const;

/**
 * Bouton « coup de cœur », coin supérieur droit de la carte. Il reprend la mécanique de
 * l'ajout express (coin inférieur gauche) : vit dans un lien, donc le clic doit être
 * arrêté net, sinon il navigue aussi.
 */
export function LikeButton({ product }: { product: CatalogProduct }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const reduced = useReducedMotion();
  const liked = isFavorite(product.id);

  const handleClick = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(product.id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={liked}
      aria-label={
        liked
          ? `Retirer ${product.name} des coups de cœur`
          : `Ajouter ${product.name} aux coups de cœur`
      }
      // Une fois aimée, la carte garde son bouton visible : l'état doit se voir sans survol.
      className={`absolute top-3 right-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-all hover:scale-110 hover:bg-background active:scale-95 ${
        liked ? 'opacity-100' : 'opacity-100 sm:opacity-0 sm:group-hover:opacity-100'
      }`}
    >
      {/* Le ressort n'accepte que deux images clés : au lieu d'un aller-retour
          1 → 1,3 → 1, la pastille se remonte à 1,3 et le ressort la ramène à 1. */}
      <motion.span
        key={liked ? 'aime' : 'non-aime'}
        initial={{ scale: liked && !reduced ? 1.3 : 1 }}
        animate={{ scale: 1 }}
        transition={CELL}
        className="inline-flex"
      >
        <HeartIcon
          className={`size-4 transition-colors ${liked ? 'fill-foreground text-foreground' : 'text-foreground'}`}
          aria-hidden="true"
        />
      </motion.span>
    </button>
  );
}
