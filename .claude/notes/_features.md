# Carte des fonctionnalités — boutique-fun

Projet d'entraînement, usage privé. Périmètre volontairement limité à une page produit.

## Stack détectée

Next.js 16.0.10 (App Router, Turbopack) · React 19.2.1 · TypeScript · Tailwind CSS v4 ·
shadcn/ui (`new-york`, base `neutral`) · `motion` 12 · registry tiers `@systaliko-ui` · pnpm 10.

Pas de base de données, pas d'API, pas de backend. Contenu statique dans `data/product.ts`.

## Fonctionnalités

| Feature | Statut | Notes |
|---|---|---|
| [produit](produit/README.md) | ✅ documentée | Page produit : galerie, coloris, tailles, prix EUR, note. |

## Hors périmètre

Décidé le 2026-12-01, à ne pas traiter comme des manques :

- catalogue multi-produits
- panier et checkout
- base de données et back-office
- authentification
- paiement

## À lire avant de toucher au code

1. `CLAUDE.md` à la racine — stack, conventions, fichiers critiques.
2. `.claude/notes/produit/README.md` — règles de la feature, **dettes techniques** et
   **petits problèmes** connus.
