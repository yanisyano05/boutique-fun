'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useId, useRef, type KeyboardEvent } from 'react';

/**
 * Pastilles de filtre reprises de `components/interior/filter-grid.tsx` (@interior).
 * Deux écarts avec l'original : pas de compteur après le libellé, et les couleurs
 * passent par les tokens du thème au lieu de `neutral-800` / `neutral-100` en dur.
 * Les ressorts et la géométrie sont ceux d'interior, au chiffre près.
 */
const CELL = { type: 'spring', stiffness: 520, damping: 34, mass: 0.45 } as const;
const INSTANT = { duration: 0 } as const;

export interface ChipOption {
  id: string;
  label: string;
}

/** Fond de la pastille active : dégradé et liseré d'interior, teinte du thème. */
const THUMB_CLASS =
  'absolute inset-0 rounded-[6px] bg-foreground bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0))] shadow-[0_0_0_1px_var(--foreground),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(0,0,0,0.22)]';

const BUTTON_CLASS =
  'group relative inline-grid h-8 select-none place-items-center rounded-[6px] px-3 outline-none focus-visible:shadow-[0_1px_3px_rgba(0,0,0,0.18)]';

const LABEL_CLASS =
  'col-start-1 row-start-1 inline-flex items-center whitespace-nowrap text-[12.5px] font-medium';

/** Libellé en deux copies superposées : l'une s'efface pendant que l'autre apparaît. */
function ChipLabel({ label, on, swap }: { label: string; on: boolean; swap: object }) {
  return (
    <span className="relative col-start-1 row-start-1 inline-grid">
      <motion.span
        aria-hidden
        initial={false}
        animate={{ opacity: on ? 0 : 1 }}
        transition={swap}
        className={`${LABEL_CLASS} text-foreground`}
      >
        {label}
      </motion.span>
      <motion.span
        aria-hidden
        initial={false}
        animate={{ opacity: on ? 1 : 0 }}
        transition={swap}
        className={`${LABEL_CLASS} text-background`}
      >
        {label}
      </motion.span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

function ChipBorder({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 rounded-[6px] border group-focus-visible:border-ring ${
        on ? 'border-transparent' : 'border-border'
      }`}
    />
  );
}

interface ChipRadioGroupProps {
  options: readonly ChipOption[];
  /** Identifiant sélectionné. Chaîne vide = aucun. */
  value: string;
  onSelect: (id: string) => void;
  label: string;
  className?: string;
}

/**
 * Choix unique. La pastille active glisse d'une option à l'autre grâce au `layoutId`
 * partagé : c'est ce mouvement-là qui vient d'interior.
 */
export function ChipRadioGroup({
  options,
  value,
  onSelect,
  label,
  className = '',
}: ChipRadioGroupProps) {
  const uid = useId();
  const reduced = useReducedMotion();
  const chips = useRef<(HTMLButtonElement | null)[]>([]);
  const swap = reduced ? INSTANT : CELL;

  const activeIndex = Math.max(
    0,
    options.findIndex((option) => option.id === value),
  );

  const go = useCallback(
    (index: number) => {
      const wrapped = (index + options.length) % options.length;
      const next = options[wrapped];
      if (!next) return;
      chips.current[wrapped]?.focus();
      onSelect(next.id);
    },
    [options, onSelect],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: options.length - 1,
    };
    const target = keys[event.key];
    if (target === undefined) return;
    event.preventDefault();
    go(target);
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`flex flex-wrap items-center gap-1.5 ${className}`}
    >
      {options.map((option, index) => {
        const on = option.id === value;
        return (
          <button
            key={option.id}
            ref={(node) => {
              chips.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on || (value === '' && index === activeIndex) ? 0 : -1}
            onClick={() => onSelect(option.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={BUTTON_CLASS}
            style={{ touchAction: 'manipulation' }}
          >
            {on ? (
              <motion.span
                aria-hidden
                layoutId={reduced ? undefined : `${uid}-thumb`}
                transition={CELL}
                className={THUMB_CLASS}
              />
            ) : null}
            <ChipBorder on={on} />
            <ChipLabel label={option.label} on={on} swap={swap} />
          </button>
        );
      })}
    </div>
  );
}

interface ChipToggleGroupProps {
  options: readonly ChipOption[];
  values: readonly string[];
  onToggle: (id: string, next: boolean) => void;
  label: string;
  className?: string;
}

/**
 * Choix multiple. Pas de pastille partagée ici : plusieurs options peuvent être actives
 * en même temps, donc chaque fond apparaît sur place, avec le même ressort.
 */
export function ChipToggleGroup({
  options,
  values,
  onToggle,
  label,
  className = '',
}: ChipToggleGroupProps) {
  const reduced = useReducedMotion();
  const swap = reduced ? INSTANT : CELL;

  return (
    <div
      role="group"
      aria-label={label}
      className={`flex flex-wrap items-center gap-1.5 ${className}`}
    >
      {options.map((option) => {
        const on = values.includes(option.id);
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(option.id, !on)}
            className={BUTTON_CLASS}
            style={{ touchAction: 'manipulation' }}
          >
            {on ? (
              <motion.span
                aria-hidden
                initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={CELL}
                className={THUMB_CLASS}
              />
            ) : null}
            <ChipBorder on={on} />
            <ChipLabel label={option.label} on={on} swap={swap} />
          </button>
        );
      })}
    </div>
  );
}
