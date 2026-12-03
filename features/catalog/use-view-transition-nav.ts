'use client';

import { usePathname, useRouter } from 'next/navigation';
import { startTransition, useCallback, useEffect, useRef } from 'react';

/** Classe qui porte `view-transition-name`, posée seulement pendant la transition. */
const MORPH_CLASS = 'vt-fiche-media';

/**
 * Filet de sécurité : si la navigation échoue, la transition doit finir quand même.
 * Sous `::view-transition`, la page ne reçoit plus les clics tant qu'elle dure.
 */
const SAFETY_MS = 700;

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => Promise<void> | void) => {
    finished: Promise<void>;
  };
};

/**
 * Navigation avec View Transitions : la photo de la carte se transforme en photo de
 * la fiche. L'API veut une promesse qui se résout quand le nouvel état est peint ;
 * le routeur App Router, lui, ne la fournit pas. On la fabrique en résolvant la
 * promesse au changement de `usePathname()`, comme le fait `next-view-transitions`.
 */
export function useViewTransitionNav() {
  const router = useRouter();
  const pathname = usePathname();
  const resolveRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    resolveRef.current?.();
    resolveRef.current = null;
  }, [pathname]);

  return useCallback(
    (href: string, media: HTMLElement | null) => {
      const doc = document as DocumentWithViewTransition;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (typeof doc.startViewTransition !== 'function' || reduced) {
        router.push(href);
        return;
      }

      // Deux éléments portant le même `view-transition-name` font échouer la
      // transition : le nom n'est posé que sur la carte cliquée.
      media?.classList.add(MORPH_CLASS);

      const transition = doc.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const timer = window.setTimeout(resolve, SAFETY_MS);
            resolveRef.current = () => {
              window.clearTimeout(timer);
              resolve();
            };
            startTransition(() => router.push(href));
          }),
      );

      transition.finished
        .finally(() => media?.classList.remove(MORPH_CLASS))
        .catch(() => {
          /* Transition interrompue : rien à signaler, l'état visuel est déjà rendu. */
        });
    },
    [router],
  );
}
