'use client';

import Image from 'next/image';
import { MinusIcon, PlusIcon, ShoppingBagIcon, Trash2Icon, XIcon } from 'lucide-react';
import { Dialog } from 'radix-ui';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/features/cart/cart-context';
import { AnimatedAmount } from '@/features/price/animated-amount';
import type { CartLine } from '@/types/catalog';

function CartLineRow({ line }: { line: CartLine }) {
  const { setQuantity, removeItem } = useCart();
  const { product, quantity } = line;

  return (
    <div className="flex gap-4 py-4">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-secondary">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{product.name}</p>
            <p className="text-sm text-muted-foreground">{product.color}</p>
          </div>
          <AnimatedAmount
            amount={product.price * quantity}
            className="shrink-0 text-sm font-semibold"
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center rounded-full border border-border">
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity - 1)}
              disabled={quantity <= 1}
              aria-label={`Retirer un exemplaire de ${product.name}`}
              className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-secondary disabled:pointer-events-none disabled:opacity-40"
            >
              <MinusIcon className="size-3.5" aria-hidden="true" />
            </button>
            <span className="w-8 text-center text-sm tabular-nums">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity + 1)}
              aria-label={`Ajouter un exemplaire de ${product.name}`}
              className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            >
              <PlusIcon className="size-3.5" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => removeItem(product.id)}
            className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Trash2Icon className="size-3.5" aria-hidden="true" />
            Retirer
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Tiroir du panier, repris de `app/cart/cart-sidebar.tsx` de Your Next Store (MIT).
 * L'original est bâti sur Base UI ; ici c'est Radix, pour ne pas mélanger deux
 * bibliothèques de primitives dans le projet. Les valeurs d'animation sont celles
 * de la démo : glissement de 2,5 rem et fondu en 200 ms, voile en 150 ms.
 */
export function CartDrawer() {
  const { lines, itemCount, subtotal, isOpen, closeCart } = useCart();

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 duration-150 supports-backdrop-filter:backdrop-blur-xs data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex h-dvh w-full flex-col border-l bg-background shadow-lg duration-200 ease-in-out data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-right-[2.5rem] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-right-[2.5rem] sm:max-w-lg">
          <div className="flex items-center justify-between border-b border-border p-6 pb-4">
            <Dialog.Title className="flex items-center gap-2 text-base font-medium">
              Votre panier
              {itemCount > 0 && (
                <span className="text-sm font-normal text-muted-foreground">
                  ({itemCount} article{itemCount > 1 ? 's' : ''})
                </span>
              )}
            </Dialog.Title>
            <Dialog.Close
              aria-label="Fermer le panier"
              className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            >
              <XIcon className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            Vérifiez les articles de votre panier avant de commander.
          </Dialog.Description>

          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 py-12">
              <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
                <ShoppingBagIcon className="size-10 text-muted-foreground" aria-hidden="true" />
              </div>
              <div className="text-center">
                <p className="text-lg font-medium">Votre panier est vide</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ajoutez un article pour commencer
                </p>
              </div>
              <Button variant="outline" onClick={closeCart}>
                Continuer mes achats
              </Button>
            </div>
          ) : (
            <>
              <ScrollArea className="min-h-40 flex-1" viewportClassName="px-6">
                <div className="divide-y divide-border">
                  {lines.map((line) => (
                    <CartLineRow key={line.product.id} line={line} />
                  ))}
                </div>
              </ScrollArea>

              <div className="mt-auto shrink-0 space-y-4 border-t border-border p-6 pt-4">
                <div className="flex items-center justify-between text-base">
                  <span className="font-medium">Sous-total</span>
                  <AnimatedAmount amount={subtotal} className="font-semibold" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Livraison calculée à l&apos;étape suivante.
                </p>
                {/* Bouton décoratif : aucun tunnel de commande n'existe dans ce projet. */}
                <Button className="h-12 w-full text-base font-medium" disabled>
                  Passer commande
                </Button>
                <button
                  type="button"
                  onClick={closeCart}
                  className="w-full text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Continuer mes achats
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
