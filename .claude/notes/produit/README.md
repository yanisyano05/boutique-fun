# Feature : produit

## Description

Page produit unique d'une boutique de maroquinerie fictive. Elle affiche une galerie d'images,
un sélecteur de coloris, un sélecteur de tailles avec gestion des indisponibilités, le prix
en euros avec prix barré, la note et les avis. Le bouton panier est décoratif : aucun panier
n'existe derrière.

## Règles spécifiques

- `data/product.ts` est la **seule** source de contenu. Pas de nom, prix ni libellé produit
  en dur dans le JSX. Le template amont faisait l'inverse (`amount={1999}`, `"Air Jordan 1"`),
  ce qui rendait le fichier de données inopérant pour tout sauf les images et les tailles.
- Prix en **centimes**. `<Price amount>` attend des unités mineures.
- Chaque coloris porte sa propre liste de tailles. Les tailles absentes du coloris actif sont
  rendues `disabled` et barrées, jamais masquées : l'utilisateur doit voir que la taille
  existe mais pas dans ce coloris.
- Le CTA panier est `disabled` tant que `selectedSize` n'appartient pas aux tailles du coloris
  actif. Ce garde est dans `product-container.tsx` (`isSizeAvailable`).
- **Les libellés qui dépendent de la nature du produit sont en dur dans `product-container.tsx`** :
  « Choisir un format », « Choisissez un format », la description de la carte de détails et le
  `subject` de la barre de note. Ils ne sont pas du contenu au sens de `data/product.ts`, mais
  changer de produit impose de les relire. `PRODUCT.sizes` porte ici des diagonales
  d'ordinateur (13", 15", 16"), pas des tailles de vêtement.
- Les composants de `components/systaliko-ui/` viennent d'un registry tiers. On ne les réécrit
  pas, on les surcharge par `className` depuis l'appelant.

## Fichiers clés

| Fichier | Rôle |
|---|---|
| `app/page.tsx` | Monte `ProductProvider` puis `ProductContainer`. |
| `app/layout.tsx` | `lang="fr"`, metadata construite depuis `PRODUCT`. |
| `components/product-container.tsx` | Mise en page de la fiche, grid `3fr 2fr` au-delà de 768 px. |
| `context/product.tsx` | État partagé : `activeColor`, `selectedSize`. |
| `data/product.ts` | Contenu : Sac à dos Marceau, 4 coloris, 3 formats (13", 15", 16"), images Pexels et Unsplash. |
| `types/product.ts` | Interfaces `Product` et `ProductColor`. |
| `features/product/price.tsx` | Formatage monétaire via `Intl.NumberFormat`, unités mineures. Prix **fixe** : l'animation de montant est réservée au panier. Libellés `sr-only` traduits le 2026-12-03. |
| `features/product/product-gallery.tsx` | Galerie et rail de vignettes responsive. |
| `features/product/product-sizes.tsx` | Grille de tailles, état disponible/indisponible. |
| `features/product/product-colors.tsx` | Pastilles de coloris. |
| `components/systaliko-ui/product-carousel.tsx` | Carrousel tiers (contexte, slides, vignettes). |
| `components/systaliko-ui/rating-stars.tsx` | Étoiles tierces. **Plus importé** depuis la barre de note du 2026-12-02. |
| `features/product/product-rating.tsx` | Barre de note : fond `bg-muted`, icône flamme animée, note et avis. |
| `components/ui/flame.tsx` | Icône animée lucide-animated, pilotée par `ref` depuis la barre de note. |
| `components/ui/accordion.tsx` | Accordéon shadcn — description et détails produit. Import `cn` recâblé, voir plus bas. |
| `components/ui/card.tsx` | Carte shadcn qui enveloppe l'accordéon. Import `cn` recâblé aussi. |
| `components/ui/scroll-area.tsx` | ScrollArea Fluid Functionalism (saveur Radix) — code tiers, ne pas réécrire. |
| `lib/omit.ts`, `lib/shape-context.tsx`, `hooks/use-touch-primary.tsx` | Dépendances du ScrollArea, installées par le registry. |

## Endpoints API

Aucun. Les données sont statiques, importées à la compilation.

## Notes importantes

### Rail de vignettes : ScrollArea Fluid Functionalism

Le rail horizontal du mobile utilise le ScrollArea de Fluid Functionalism, installé le
2026-12-02 par URL :

```bash
pnpm dlx shadcn@latest add "https://www.fluidfunctionalism.com/r/scroll-area.json" --overwrite
```

Trois décisions prises à l'installation, à reproduire si on réinstalle :

1. **Saveur Radix, pas Base UI.** Le projet dépend déjà de `@radix-ui/*`. La saveur Base UI
   (`/r/base/scroll-area.json`) aurait ajouté un second moteur de primitives pour le même
   composant. Les deux saveurs visent le même chemin cible, donc on n'en mélange jamais deux.
2. **`lib/utils.ts` restauré après coup.** Le registry dépend de l'item `utils` de shadcn, qui
   vaut aujourd'hui `export { cn } from "cn"` et tire le paquet npm `cn`. Notre `cn` maison
   (clsx + tailwind-merge) est conservé, et le paquet `cn` a été retiré. À refaire après tout
   `--overwrite` : `git checkout -- lib/utils.ts && pnpm remove cn`.
3. **Correctif du pouce vendoré dans `app/globals.css`.** Voir ci-dessous.

### Accordéon et carte : import `cn` recâblé

`pnpm dlx shadcn@latest add accordion` puis `add card` (2026-12-02) ont généré
`components/ui/accordion.tsx` et `components/ui/card.tsx` avec `import { cn } from "cn"`, soit
le paquet npm. Le projet garde son `cn` maison, donc les deux imports ont été recâblés sur
`@/lib/utils` et le paquet retiré. **À refaire après toute réinstallation de l'un des deux**,
sinon le build casse sur un module introuvable. L'accordéon a aussi ajouté le paquet parapluie
`radix-ui` (et non un `@radix-ui/react-accordion` isolé) : c'est ce que le composant importe,
on ne le change pas.

### Barre de note et pastille de coloris

- La note n'est plus rendue en étoiles mais en barre : `features/product/product-rating.tsx`.
  Le tracé de l'icône se dessine une fois à l'affichage et se rejoue au survol de la barre.
  `useReducedMotion()` coupe les deux — le projet n'a pas de `MotionConfig` à la racine, donc
  chaque composant animé doit gérer lui-même la préférence système.
- `ProductColor.swatch` porte la teinte réelle du tissu en hexadécimal. La pastille utilise un
  `style` inline : c'est une couleur de **donnée**, aucune classe Tailwind ni token de thème ne
  peut la porter. Seule exception admise à la règle « pas de style inline » du projet.
- Les photos étant des mises en scène, la pastille est le seul endroit où la teinte est lisible.

### Description et détails : `PRODUCT.details`

La description et les sections « Matières et entretien », « Coupe et taille », « Livraison et
retours » vivent dans `data/product.ts` et sont rendues dans un accordéon placé **après les
boutons d'action**, en bas de colonne. `PRODUCT.description` reste un champ à part : il sert
aussi la `metadata` de `app/layout.tsx`. Les sections supplémentaires sont dans
`PRODUCT.details`, typées `ProductDetail`.

L'accordéon est en `type="single" collapsible`, premier panneau ouvert par défaut, et il est
enveloppé dans une `Card` avec `CardHeader` / `CardTitle` / `CardDescription`.

### Galerie collante au défilement

Depuis que la colonne droite est longue, la galerie porte
`md:sticky md:top-8 md:self-start` : l'image et son rail de vignettes restent visibles pendant
qu'on fait défiler les détails. Vérifié : le haut de la galerie se fige à 32 px du bord et ne
bouge plus jusqu'au bas de page.

Deux conditions à ne pas casser : aucun ancêtre ne doit passer en `overflow` autre que
`visible`, sinon le `sticky` est silencieusement neutralisé ; et la grille garde `items-start`,
sans quoi la colonne s'étire sur toute la hauteur et il n'y a plus rien à faire coller.

**Limite connue** : la galerie mesure 544 px de haut à 1440 px de large. Sur une fenêtre plus
courte que 576 px, son bas est coupé et reste inaccessible. Aucun garde-fou n'est posé.

### Contraste sur les fonds gris

`text-muted-foreground` passe tout juste AA sur blanc (4,57:1) mais tombe à **4,35:1** sur
`bg-muted` (`rgb(245,245,245)`), donc sous le seuil de 4,5:1. Partout où un texte secondaire est
posé sur `bg-muted` — barre de note, description de la carte, corps des panneaux — il utilise
`text-foreground/65`, mesuré à **6,04:1**. Ne pas remettre `text-muted-foreground` sur ces fonds.

### Correctif du pouce de scrollbar (vérifié au navigateur)

Radix ne définit que la variable CSS de l'axe actif — `--radix-scroll-area-thumb-width` sur une
barre horizontale, `--radix-scroll-area-thumb-height` sur une verticale — alors que son `style`
inline pose toujours les deux. La dimension manquante retombe sur `auto`, donc **0 px**, et les
classes `h-1` / `w-1` du composant perdent contre le style inline. Mesuré sur la page :
`thumbComputedHeight: "0px"` — le pouce était invisible.

Quatre règles en fin de `app/globals.css` reprennent la main avec `!important`, sans toucher au
fichier du registry : le correctif survit donc à un `shadcn add ... --overwrite`. Valeurs reprises
telles quelles du composant : 4 px au repos, 6 px au survol.

Si le pouce redevient invisible après une mise à jour du registry, vérifier d'abord que ces règles
sont toujours en bas de `globals.css`.

---

# Dettes techniques

Classées par ce qu'elles coûteront si le projet dépasse un jour le stade du jouet.

## 1. Licence absente sur le template amont — bloquant hors usage privé

`YoucefBnm/ecommerce-product-template` a `license: null`. Sur GitHub, l'absence de licence
signifie **tous droits réservés** : aucun droit de réutilisation n'est accordé, même sur un
dépôt public. Arbitrage du 2026-12-01 : on continue en **usage strictement privé et local**.

Avant toute réutilisation chez un client ou toute publication, il faut soit obtenir une licence
du dépôt amont, soit réécrire les composants repris (`components/systaliko-ui/`,
`features/product/price.tsx`) depuis `fluid-storybook` et shadcn.

## 2. Dépendance à des images hotlinkées chez Pexels

`data/product.ts` pointe vers `images.pexels.com`. Rien n'est hébergé par le projet. Si Pexels
change ses URL, bloque le hotlinking ou retire une photo, la page casse sans prévenir.

Correctif quand ça comptera : passer par le service R2 (skill `upload-image`), qui génère les
variantes webp 768/1920 et rend des URL stables. Les hotlinks Amazon du template d'origine ont
déjà été retirés pour cette raison.

## 3. Pas de base de données

`data/product.ts` est un objet TypeScript. C'est le périmètre voulu, mais si la boutique grandit,
la règle maison impose PostgreSQL + Prisma (UUID en clé primaire, index sur les champs filtrés,
transactions sur les écritures multi-tables). Le contrat `Product` est déjà proche d'un modèle,
la migration serait mécanique.

## 4. Toute la page est un Client Component

`app/page.tsx` porte `'use client'` parce que `ProductProvider` est un contexte React. Sept
fichiers de la page sont clients. Cela viole la règle maison « Server Component par défaut »
(`~/.claude/rules/nextjs.md`).

La page est statique au build, donc l'impact réel est faible aujourd'hui. Le correctif propre :
garder `page.tsx` en Server Component, y lire les données, et ne passer en client que l'îlot
interactif (galerie, sélecteurs, CTA).

## 5. Dépôt amont mort

Un seul push, le 2025-12-16. Deux étoiles, zéro fork, zéro issue. Aucune correction de bug ni
mise à jour de sécurité à espérer en amont : tout ce qui casse ici est à réparer ici.

## 6. Zéro test

Aucun test unitaire ni end-to-end. Les comportements vérifiés à la main au navigateur
(bascule de coloris, désactivation du CTA, responsive aux trois breakpoints) ne sont protégés
par rien contre une régression.

---

# Petits problèmes

Sans gravité aujourd'hui, listés pour ne pas les redécouvrir.

## Contenu et visuel

- **Les quatre coloris viennent de deux banques d'images et ne montrent pas le même sac.**
  Noir et Bordeaux sont des packshots studio Unsplash (le même sac sous plusieurs angles),
  Cognac des photos Pexels en extérieur, Kaki un sac en toile cirée à renforts de cuir, donc
  pas le même matériau que les trois autres — ce que la section « Matières » assume
  explicitement. Aucune banque gratuite ne propose un produit unique décliné en quatre teintes.
  Correctif côté `data/product.ts` le jour où de vraies photos arrivent, pas côté code. La
  pastille `ProductColor.swatch` porte la teinte réelle et n'accompagne que le coloris actif.
- **Aucune bascule de thème sombre** alors que `app/globals.css` définit un bloc `.dark` complet.
  Rien ne pose jamais la classe `dark`, donc ces tokens sont morts.
- **`public/` contient encore les SVG de create-next-app** : `file.svg`, `globe.svg`, `next.svg`,
  `vercel.svg`, `window.svg`. Aucun n'est référencé.
- **`README.md` est toujours le boilerplate create-next-app**, en anglais, et décrit un projet
  qui n'est pas celui-ci.
- **`app/favicon.ico` est l'icône Next.js par défaut.**

## Code

- **Code mort dans `context/product.tsx`** : `useActiveProductColor` retourne `activeImage` et
  `handleMouse`, que `ProductProvider` ne consomme pas. État et handler inutilisés.
- **Code mort dans `components/systaliko-ui/product-carousel.tsx`** : `ProductImage` est exporté
  mais jamais importé nulle part.
- **`components/systaliko-ui/rating-stars.tsx` n'est plus importé** depuis que la barre de note
  a remplacé les étoiles, le 2026-12-02. Fichier conservé, mais plus rien ne l'utilise.
- **`role="button"` redondant** sur un vrai `<button>` dans `product-sizes.tsx:32`. L'attribut
  ARIA répète le rôle natif.
- **Assertion non nulle** `PRODUCT.rating!` dans `product-container.tsx:69`. Elle est protégée
  par le `<Activity mode=...>` qui l'entoure, mais le typage ne le sait pas.
- **`PriceCompareAt` rend un conteneur vide** quand `compareAtPrice` est absent : `format(null!)`
  retourne une chaîne vide, mais le `<span>` et son texte lecteur d'écran « Old Price: » sont
  quand même produits. Latent : le produit actuel est en promotion. Visible dès qu'un produit
  ne le sera pas.
- **Textes lecteur d'écran en anglais** dans `features/product/price.tsx` : « Price: »,
  « Old Price: », « Save: », « Free », « Price not available ». La page est en français.
  Composant tiers, non réécrit.
- **La vignette change l'image au survol** (`onMouseEnter` dans `product-carousel.tsx:108`).
  Sur desktop, un simple passage de souris modifie l'image affichée sans intention de clic.
  Comportement du composant tiers, discutable mais assumé.
- **`currencyMinorUnits` ne connaît que USD, EUR, GBP et JPY.** Toute autre devise retombe sur
  2 décimales par défaut, ce qui est faux pour les devises sans sous-unité.
- **`selectedSize` n'est pas réinitialisé au changement de coloris.** Si la taille choisie
  n'existe pas dans le nouveau coloris, le CTA se désactive correctement, mais plus aucune
  taille n'apparaît sélectionnée : l'ancienne valeur reste en mémoire sans retour visuel.

## Environnement

- **Le port 3000 est occupé par un autre projet**, Next bascule automatiquement sur 3001.
- **Avertissement répété au build** : `[baseline-browser-mapping] The data in this module is
  over two months old.` Sans effet sur le résultat, vient d'une dépendance transitive de Next.
