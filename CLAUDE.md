# boutique-fun

Boutique de maroquinerie : une fiche produit et une page de liste. Projet d'entraînement, usage privé.
Repris du template public `YoucefBnm/ecommerce-product-template` (historique git d'origine jeté).

> Périmètre décidé le 2026-12-01, élargi le 2026-12-03 : **une fiche produit** (`/`) et
> **une page boutique** (`/produits`), cette dernière reprise de Your Next Store (MIT).
> Panier local, en mémoire. Pas de base de données, pas de tunnel de commande, pas de
> fiche par `slug` : toutes les cartes mènent à la fiche unique. C'est le périmètre,
> pas un oubli.

## Stack

| Couche | Technologie |
|---|---|
| Framework | Next.js 16.0.10 (App Router, Turbopack, `reactCompiler: true`) |
| UI | React 19.2.1, Tailwind CSS v4, shadcn/ui (style `new-york`, base `neutral`) |
| Animation | `motion` 12 |
| Registry tiers | `@systaliko-ui` → `https://systaliko-ui.vercel.app/r/{name}.json` |
| Scrollbars | Fluid Functionalism, saveur **Radix**, installé par URL (`/r/scroll-area.json`) |
| Page boutique | reprise de [yournextstore](https://github.com/yournextstore/yournextstore) (MIT) |
| Pastilles de filtre | registry `@interior` → `https://www.interior.dev/r/{name}.json` |
| Transitions | View Transitions API native (morphing carte → fiche), pas de dépendance |
| Package manager | pnpm 10 (Node 24) |

Palette : **tokens shadcn neutres d'origine**, aucune couleur de marque. Décision assumée,
pas une étape sautée. Les tokens vivent dans `app/globals.css` (`@theme inline` + `:root` + `.dark`).

## Architecture

```
app/
├── layout.tsx          # lang="fr", metadata dérivée de PRODUCT
├── page.tsx            # 'use client' — monte ProductProvider + ProductContainer
└── globals.css         # tokens shadcn neutres
├── produits/
│   ├── layout.tsx      # coquille boutique : en-tête, pied de page, panier
│   └── page.tsx        # liste : filtres, tri, grille, pagination
components/
├── product-container.tsx       # assemblage de la fiche
├── site-header.tsx             # en-tête collant de la boutique
├── site-footer.tsx             # pied de page de la boutique
├── systaliko-ui/               # code tiers : carrousel, étoiles — NE PAS réécrire
└── ui/                         # shadcn : button, badge, separator, sheet, slider…
context/product.tsx     # coloris actif + taille sélectionnée
data/product.ts         # LA source de vérité de la fiche
data/catalog.ts         # LA source de vérité du catalogue (15 produits)
features/product/       # price, product-gallery, product-sizes, product-colors
features/catalog/       # carte, filtres, tri, pagination, transition de vue
features/cart/          # contexte panier, tiroir, bouton
lib/catalog.ts          # facettes, filtrage, tri, pagination
types/product.ts        # interfaces Product et ProductColor
types/catalog.ts        # interfaces du catalogue et du panier
```

## Conventions

- **Tout le contenu passe par `data/product.ts`.** Aucune chaîne produit en dur dans le JSX :
  c'était le défaut principal du template amont, il a été corrigé, ne pas le réintroduire.
- **`price` et `compareAtPrice` sont en centimes.** Le composant `<Price amount>` attend des
  unités mineures. `24900` s'affiche `249,00 €`.
- Devise et locale viennent aussi de `PRODUCT` (`currency: 'EUR'`, `locale: 'fr-FR'`).
- Images : hôtes autorisés dans `next.config.ts` → `images.unsplash.com`, `m.media-amazon.com`,
  `images.pexels.com`. Ajouter un `remotePatterns` avant d'utiliser un autre hôte.
- pnpm exclusivement. `sharp` et `unrs-resolver` sont déclarés dans `pnpm.onlyBuiltDependencies`.
- **Le CLI shadcn tire le paquet npm `cn`** à chaque installation, et son item `utils` vaut
  désormais `export { cn } from "cn"`. Deux conséquences : `--overwrite` écrase `lib/utils.ts`,
  et un composant généré peut importer `cn` depuis `"cn"` au lieu de `@/lib/utils`. Après chaque
  installation : `git checkout -- lib/utils.ts`, recâbler les imports `from "cn"`, `pnpm remove cn`.
  Détail dans la note de la feature produit.
- Règles globales applicables : `~/.claude/rules/` (code-style, nextjs, frontend,
  defensive-programming). Non recopiées ici volontairement — un projet jouet n'a pas à
  dupliquer sept fichiers de règles.

## Commandes

```bash
pnpm dev     # le port 3000 est souvent pris par un autre projet, Next bascule sur 3001
pnpm build
pnpm lint
pnpm format:write
```

## Fichiers critiques

| Chemin | Rôle |
|---|---|
| `data/product.ts` | Contenu de la fiche : prix, coloris, formats, images. |
| `data/catalog.ts` | Contenu de la boutique : les 15 produits de la grille. |
| `lib/catalog.ts` | Facettes, filtrage, tri, pagination. Logique pure. |
| `types/product.ts` | Contrat `Product` / `ProductColor`. |
| `components/product-container.tsx` | Assemblage et mise en page de la fiche. |
| `features/product/product-gallery.tsx` | Galerie responsive (rail vertical ≥ 768 px, rang scrollable en dessous). |
| `next.config.ts` | Whitelist des hôtes d'images. |

## Suite

Dettes techniques et petits problèmes connus : `.claude/notes/produit/README.md`.
