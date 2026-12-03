# Carte des fonctionnalités — boutique-fun

Projet d'entraînement, usage privé. Deux pages : la fiche produit et la liste de la boutique.

## Stack détectée

Next.js 16.0.10 (App Router, Turbopack) · React 19.2.1 · TypeScript · Tailwind CSS v4 ·
shadcn/ui (`new-york`, base `neutral`) · `motion` 12 · registry tiers `@systaliko-ui` · pnpm 10.

Pas de base de données, pas d'API, pas de backend. Contenu statique dans `data/product.ts`
et `data/catalog.ts`. Panier en mémoire, perdu au rechargement.

## Fonctionnalités

| Feature | Statut | Notes |
|---|---|---|
| [produit](produit/README.md) | ✅ documentée | Page produit : galerie, coloris, formats, prix EUR, note. |
| [boutique](boutique/README.md) | ✅ documentée | Liste `/produits` reprise de Your Next Store : grille, filtres, tri, pagination, en-tête, pied de page, tiroir panier. |

## Hors périmètre

Décidé le 2026-12-01, révisé le 2026-12-03 : le catalogue et le panier sont entrés dans le
périmètre à la demande de Yanis. Restent hors périmètre, à ne pas traiter comme des manques :

- base de données et back-office
- authentification et espace client
- tunnel de commande et paiement
- fiche produit par `slug` : une seule fiche existe, toutes les cartes y mènent

## À lire avant de toucher au code

1. `CLAUDE.md` à la racine — stack, conventions, fichiers critiques.
2. `.claude/notes/produit/README.md` — règles de la feature, **dettes techniques** et
   **petits problèmes** connus.
3. `.claude/notes/boutique/README.md` — provenance du code (Your Next Store, MIT), règles
   du catalogue et détail des deux animations (morphing de carte, tiroir du panier).
