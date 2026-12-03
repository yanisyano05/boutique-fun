'use client';

import Link from 'next/link';
import { MenuIcon, SearchIcon, UserRoundIcon } from 'lucide-react';
import { useState } from 'react';

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { CartButton } from '@/features/cart/cart-button';
import { BRAND } from '@/data/shop';

const NAV_LINKS = [
  { href: '/produits', label: 'Tous les produits' },
  { href: '/produits?categorie=Sacs+%C3%A0+dos', label: 'Sacs à dos' },
  { href: '/produits?categorie=Petite+maroquinerie', label: 'Petite maroquinerie' },
  { href: '/produits?categorie=Ceintures', label: 'Ceintures' },
];

/** Champ de recherche : un simple formulaire GET, donc aucun JavaScript pour filtrer. */
function SearchForm({ className }: { className?: string }) {
  return (
    <form action="/produits" className={className} role="search">
      <div className="relative">
        <SearchIcon
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          name="q"
          placeholder="Rechercher un produit"
          aria-label="Rechercher un produit"
          className="h-9 w-full rounded-full border border-border bg-background pr-4 pl-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
      </div>
    </form>
  );
}

/** En-tête repris de `app/layout.tsx` de Your Next Store (MIT) : logo, nav centrée, actions. */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                aria-label="Ouvrir le menu"
                className="-order-1 rounded-full p-2 transition-colors hover:bg-secondary lg:hidden"
              >
                <MenuIcon className="size-6" aria-hidden="true" />
              </SheetTrigger>
              <SheetContent side="left" className="gap-0 overflow-y-auto p-6">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="mt-6">
                  <SearchForm />
                </div>
                <nav className="mt-4 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <Link href="/produits" className="text-xl font-bold">
              {BRAND.name}
            </Link>

            <nav className="hidden items-center gap-6 lg:absolute lg:top-1/2 lg:left-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <SearchForm className="hidden w-64 md:block" />
            {/* Aucun espace client n'existe : le bouton le dit plutôt que de mener à une 404. */}
            <Tooltip>
              <TooltipTrigger
                aria-label="Espace client, à venir"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary"
              >
                <UserRoundIcon className="size-5" aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                Espace client à venir
              </TooltipContent>
            </Tooltip>
            <CartButton />
          </div>
        </div>
      </div>
    </header>
  );
}
