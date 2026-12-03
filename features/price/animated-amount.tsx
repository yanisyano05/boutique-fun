'use client';

import { useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { formatMoney } from '@/lib/money';
import { cn } from '@/lib/utils';

/**
 * Montant qui roule d'une valeur à l'autre. Mécanique de `@magicui/number-ticker` —
 * une `MotionValue` tirée par un ressort, et le texte écrit en impératif pour ne pas
 * repasser par React à chaque image. Le composant du registry n'a pas été installé :
 * il formate en dur avec `Intl.NumberFormat("en-US")`, donc « 249.00 » au lieu de
 * « 249,00 € », et son format n'est pas réglable depuis l'extérieur.
 *
 * Trois règles, décidées le 2026-12-03 :
 * - **Rien à l'apparition.** Le premier montant s'affiche tel quel, sans décompte
 *   depuis zéro. Seul un *changement* de montant anime : dans le panier, les boutons
 *   plus, moins et retirer.
 * - Le rendu serveur donne donc le montant exact, pour un lecteur d'écran comme pour
 *   un robot.
 * - `prefers-reduced-motion` coupe le ressort : le montant change d'un coup.
 */
const SPRING = { damping: 60, stiffness: 100 } as const;

/**
 * Filet de sécurité. Le ressort n'avance qu'avec les images du navigateur : onglet en
 * arrière-plan, machine saturée, et il se fige en route — l'écran garderait alors un
 * montant faux. Passé ce délai, largement au-delà de la durée du ressort, le montant
 * exact est posé quoi qu'il arrive.
 */
const SETTLE_MS = 2500;

interface AnimatedAmountProps extends React.ComponentProps<'span'> {
  /** Montant en centimes, comme partout ailleurs dans le projet. */
  amount: number;
  currency?: string;
  locale?: string;
}

export function AnimatedAmount({
  amount,
  currency,
  locale,
  className,
  ...props
}: AnimatedAmountProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const target = useMotionValue(amount);
  const spring = useSpring(target, SPRING);

  // Le texte rendu par React est celui du premier montant, et il ne bouge plus :
  // les suivants sont écrits par le ressort. Sans cela, React poserait la valeur
  // d'arrivée avant que le roulement ne commence, et on la verrait deux fois.
  // État et non ref : une ref ne se lit pas pendant le rendu.
  const [initialAmount] = useState(amount);
  const previousAmount = useRef(amount);

  useEffect(() => {
    if (previousAmount.current === amount) return;
    previousAmount.current = amount;

    if (reduced) {
      if (ref.current) {
        ref.current.textContent = formatMoney(amount, currency, locale);
      }
      return;
    }

    target.set(amount);

    // `jump` et non une simple écriture du texte : il arrête le ressort en cours.
    // Sans cela, une image tardive réécrirait par-dessus une valeur de passage.
    const settle = window.setTimeout(() => spring.jump(amount), SETTLE_MS);
    return () => window.clearTimeout(settle);
  }, [amount, reduced, target, spring, currency, locale]);

  useEffect(
    () =>
      spring.on('change', (latest) => {
        if (ref.current) {
          ref.current.textContent = formatMoney(Math.round(latest), currency, locale);
        }
      }),
    [spring, currency, locale],
  );

  return (
    <span ref={ref} className={cn('tabular-nums', className)} {...props}>
      {formatMoney(initialAmount, currency, locale)}
    </span>
  );
}
