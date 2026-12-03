'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, type MouseEvent } from 'react';

import { LikeButton } from '@/features/catalog/like-button';
import { QuickAddButton } from '@/features/catalog/quick-add-button';
import { useViewTransitionNav } from '@/features/catalog/use-view-transition-nav';
import { formatMoney } from '@/lib/money';
import type { CatalogProduct } from '@/types/catalog';

/**
 * Carte de la grille, reprise de `components/product-card.tsx` de Your Next Store (MIT) :
 * visuel carré sur fond `secondary`, fondu vers la deuxième photo au survol, nom puis prix.
 * Le clic déclenche en plus le morphing de la photo vers la fiche (voir le hook).
 */
export function ProductCard({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const navigate = useViewTransitionNav();
  const [primaryImage, secondaryImage] = product.images;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Clic milieu, Ctrl/Cmd, nouvel onglet : laisser le navigateur faire son travail.
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    navigate(product.href, mediaRef.current);
  };

  return (
    <Link href={product.href} onClick={handleClick} className="group">
      <div
        ref={mediaRef}
        className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-secondary"
      >
        <QuickAddButton product={product} />
        <LikeButton product={product} />
        <Image
          src={primaryImage}
          alt={product.name}
          fill
          sizes="(max-width: 1280px) 50vw, 33vw"
          priority={priority}
          className={`object-cover transition-opacity duration-500 ${
            secondaryImage ? 'group-hover:opacity-0' : ''
          }`}
        />
        {secondaryImage && (
          <Image
            src={secondaryImage}
            alt={`${product.name}, autre vue`}
            fill
            sizes="(max-width: 1280px) 50vw, 33vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
      </div>
      <div className="space-y-1">
        <h2 className="text-base font-medium text-foreground">{product.name}</h2>
        <p className="flex flex-wrap items-baseline gap-2">
          <span className="text-base font-semibold text-foreground tabular-nums">
            {formatMoney(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-muted-foreground line-through tabular-nums">
              {formatMoney(product.compareAtPrice)}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
