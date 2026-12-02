'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

import { FlameIcon, type FlameIconHandle } from '@/components/ui/flame';

interface ProductRatingProps {
  /** Note moyenne sur 5. */
  rating: number;
  reviewCount?: number;
  /** Locale BCP 47 pour le formatage du nombre, ex. 'fr-FR'. */
  locale: string;
  /** Ce que la note qualifie, au singulier : « cet ensemble », « cette marque ». */
  subject: string;
}

export function ProductRating({
  rating,
  reviewCount,
  locale,
  subject,
}: ProductRatingProps) {
  const iconRef = useRef<FlameIconHandle>(null);
  const prefersReducedMotion = useReducedMotion();

  // Le tracé se dessine une fois à l'affichage : l'icône est décorative et
  // personne ne survolera une pastille de 20 px pour la découvrir.
  useEffect(() => {
    if (prefersReducedMotion) return;
    iconRef.current?.startAnimation();
  }, [prefersReducedMotion]);

  const replay = useCallback(() => {
    if (prefersReducedMotion) return;
    iconRef.current?.startAnimation();
  }, [prefersReducedMotion]);

  return (
    <div
      className="flex items-center gap-3 rounded-xl bg-muted px-4 py-3 transition-colors duration-200 ease-out hover:bg-accent"
      onMouseEnter={replay}
    >
      <FlameIcon
        ref={iconRef}
        size={20}
        className="shrink-0 text-foreground"
        aria-hidden="true"
      />
      <p className="text-sm">
        Note moyenne de{' '}
        <span className="font-medium tabular-nums">
          {rating.toLocaleString(locale)}
        </span>{' '}
        pour {subject}
        {/* text-foreground/65 et non text-muted-foreground : sur bg-muted ce
            dernier tombe à 4,35:1, sous le seuil AA de 4,5:1. */}
        {reviewCount ? (
          <span className="text-foreground/65">
            {' · '}
            {reviewCount.toLocaleString(locale)} avis
          </span>
        ) : null}
      </p>
    </div>
  );
}
