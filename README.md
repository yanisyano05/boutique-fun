# boutique-fun

Une boutique de maroquinerie fictive, montée pour s'entraîner. Deux pages, beaucoup
d'animations, et **rien derrière** : pas de serveur, pas de base de données, pas de
paiement. C'est un terrain d'exercice front-end, pas un produit.

## Ce qu'il y a dedans

| Page | Contenu |
|---|---|
| `/` | Fiche produit : galerie avec rail de vignettes, coloris, formats, prix, note, détails repliables |
| `/produits` | Boutique : grille de 15 articles, filtres, tri, pagination, en-tête, pied de page, tiroir de panier |

Le catalogue et les textes sont inventés. Les photos viennent de Pexels et d'Unsplash.

## Les animations

C'est le cœur de l'exercice. Chaque valeur a été relevée sur sa source, puis vérifiée au
navigateur.

- **Morphing de la carte vers la fiche** — View Transitions API native, 450 ms,
  `cubic-bezier(.2, 0, 0, 1)`, flou de 2 px à mi-trajet. Pas de dépendance : la promesse
  qu'attend `startViewTransition()` est résolue sur le changement de `usePathname()`.
- **Réorganisation de la grille** — au clic sur un tri ou un filtre, les cartes qui restent
  glissent vers leur nouvelle place, les partantes sortent, les arrivantes montent.
  `AnimatePresence` en `popLayout`, ressort `stiffness 260 / damping 34`.
- **Pastilles de filtre** — la pastille active glisse d'une option à l'autre (`layoutId`),
  le libellé passe en fondu croisé. Ressort `stiffness 520 / damping 34`.
- **Tiroir du panier** — glissement court de 2,5 rem en 200 ms, voile noir à 80 % avec un
  flou de 4 px en 150 ms.
- **Montants du panier** — les totaux roulent d'une valeur à l'autre, uniquement sur les
  boutons plus, moins et retirer. Rien à l'apparition.
- **Coup de cœur et ajout express** — apparition au survol de la carte, rebond à ressort.

Tout est coupé par `prefers-reduced-motion`.

## Purement front-end

Le panier vit en mémoire : il disparaît au rechargement, rien n'est envoyé nulle part, et
le bouton « Passer commande » est désactivé. Pas d'espace client, pas de recherche serveur,
pas de fiche par identifiant produit — toutes les cartes mènent à l'unique fiche. C'est le
périmètre assumé du projet, pas une liste de choses oubliées.

## Stack

Next.js 16 (App Router, Turbopack, React Compiler) · React 19 · TypeScript · Tailwind CSS v4 ·
shadcn/ui · `motion` 12 · pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
pnpm lint
```

## Provenance

Code repris, adapté et crédité dans les notes du projet :

- la page boutique, le tiroir du panier et leurs composants viennent de
  [Your Next Store](https://github.com/yournextstore/yournextstore) (MIT) ;
- les pastilles de filtre et les ressorts de réorganisation viennent du registry
  [interior](https://www.interior.dev) ;
- la base du projet est le template [`YoucefBnm/ecommerce-product-template`](https://github.com/YoucefBnm/ecommerce-product-template) ;
- la barre de défilement du rail de vignettes vient de
  [Fluid Functionalism](https://www.fluidfunctionalism.com).

Détail des écarts avec chaque source, des décisions et des limites connues :
`.claude/notes/boutique/README.md` et `.claude/notes/produit/README.md`.
