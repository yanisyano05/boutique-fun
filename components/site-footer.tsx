import Link from 'next/link';

import { BRAND } from '@/data/shop';

const SHOP_LINKS = [
  { href: '/produits?categorie=Sacs+%C3%A0+dos', label: 'Sacs à dos' },
  { href: '/produits?categorie=Besaces', label: 'Besaces' },
  { href: '/produits?categorie=Petite+maroquinerie', label: 'Petite maroquinerie' },
  { href: '/produits?categorie=Ceintures', label: 'Ceintures' },
];

/** Rubriques sans page derrière : rendues en texte, pas en lien, pour ne pas mener à une 404. */
const SUPPORT_LABELS = ['Notre atelier', 'Nous écrire', 'Entretien du cuir', 'Questions fréquentes'];
const LEGAL_LABELS = ['Conditions de vente', 'Confidentialité', 'Retours et remboursements'];

/** Pied de page repris de `app/footer.tsx` de Your Next Store (MIT). */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 py-12 sm:flex-row sm:gap-16 sm:py-16">
          <div className="sm:max-w-xs">
            <Link href="/produits" className="text-xl font-bold text-foreground">
              {BRAND.name}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {BRAND.baseline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Boutique</h3>
            <ul className="mt-4 space-y-3">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Aide</h3>
            <ul className="mt-4 space-y-3">
              {SUPPORT_LABELS.map((label) => (
                <li key={label} className="text-sm text-muted-foreground">
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Mentions</h3>
            <ul className="mt-4 space-y-3">
              {LEGAL_LABELS.map((label) => (
                <li key={label} className="text-sm text-muted-foreground">
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © {year} {BRAND.name}. Tous droits réservés.
          </p>
          <p className="text-xs text-muted-foreground">
            Projet d&apos;entraînement : aucune commande n&apos;est traitée.
          </p>
        </div>
      </div>
    </footer>
  );
}
