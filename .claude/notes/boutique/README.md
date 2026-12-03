# Feature : boutique

## Description

Page de liste des produits (`/produits`), reprise de la page `/products` de
[Your Next Store](https://github.com/yournextstore/yournextstore) (licence MIT) et de sa
démo <https://demo.yournextstore.com/products>. Elle apporte la grille de produits, la
colonne de filtres, le tri, la pagination, l'en-tête, le pied de page et le tiroir du
panier. Demandée le 2026-12-03 : elle **élargit** le périmètre d'origine du projet, qui
se limitait à une seule fiche produit.

## Provenance et licence

Deux sources, deux rôles : **Your Next Store** pour la page et sa logique, **interior**
pour l'habillage et les animations des boutons de filtre.

### Your Next Store (MIT, © Your Next Store) Fichiers sources
consultés : `app/products/products-view.tsx`, `components/listing-products.tsx`,
`components/product-card.tsx`, `components/listing-pagination.tsx`,
`components/sections/product-filters.tsx`, `app/products/products-sort-select.tsx`,
`app/cart/cart-sidebar.tsx`, `app/cart-button.tsx`, `components/quick-add-button.tsx`,
`app/navbar.tsx`, `app/footer.tsx`, `app/layout.tsx`.

Deux écarts assumés avec l'original :

- **Radix au lieu de Base UI.** YNS a migré ses primitives sur `@base-ui/react` ; le projet
  est sur Radix. Mélanger les deux dans un même projet est à éviter, donc le tiroir du
  panier est écrit sur `Dialog` de `radix-ui` avec les valeurs d'animation de la démo.
- **Pas de logos de moyens de paiement.** L'original affiche Visa, Mastercard, Apple Pay,
  Klarna… Ce sont des marques déposées et aucun paiement n'existe ici.

### interior (`@interior`, 2026-12-03)

`pnpm dlx shadcn@latest add @interior/filter-grid` — et non `bunx`, le projet est en pnpm.
Le CLI a déposé `components/interior/filter-grid.tsx` et ajouté le registre
`@interior` → `https://www.interior.dev/r/{name}.json` dans `components.json`.

Le composant `FilterGrid` **n'est pas monté tel quel** : il impose sa propre grille, à
hauteur fixe, scrollable, avec ses cartes bordées. La monter reviendrait à jeter la mise
en page de la boutique. Ce sont ses pièces qui ont été reportées, à l'identique :

| Pièce d'interior | Où elle vit maintenant |
|---|---|
| Pastilles `role="radio"`, pastille active en `layoutId`, libellé en fondu croisé | `features/catalog/filter-chips.tsx` |
| Ressort `CELL` (stiffness 520, damping 34, mass 0,45) | pastilles et bouton coup de cœur |
| Ressort `MOVE` (stiffness 260, damping 34, mass 0,8), `EASE`, `LEAVE` | `features/catalog/product-grid.tsx` |
| `AnimatePresence mode="popLayout"` + `layout="position"` | `features/catalog/product-grid.tsx` |

Trois écarts assumés :

- **Pas de compteur** après le libellé des pastilles, demandé explicitement.
- **Couleurs par tokens** (`bg-foreground`, `text-background`, `border-border`) au lieu des
  `neutral-800` / `neutral-100` en dur de l'original. Les dégradés et liserés internes, eux,
  sont des alphas de blanc et de noir : repris tels quels.
- **Le fichier du registry est exclu d'ESLint** (`components/interior/**`) : il écrit dans
  une ref pendant le rendu, ce que `react-hooks/refs` refuse. On ne réécrit pas du code de
  registry, et le fichier reste comme référence du report.

## Règles spécifiques

- `data/catalog.ts` est la seule source du catalogue, comme `data/product.ts` l'est pour la
  fiche. Aucun nom ni prix en dur dans le JSX.
- Les prix du catalogue sont en **centimes**, comme ceux de la fiche. `formatMoney()`
  (`lib/money.ts`) fait la conversion.
- Les facettes de filtre sont **calculées** depuis le catalogue (`getFacets()`). Ajouter un
  produit avec une nouvelle couleur suffit à faire apparaître la case à cocher.
- Les filtres actifs viennent du serveur par la prop `active`, jamais de `useSearchParams()`
  dans les composants de filtre : c'est la règle de l'original, elle garde la coquille
  prérendable.
- Un filtre ou un tri qui change **efface `page`** : la page 2 d'un résultat rétréci n'existe
  parfois plus.
- Les libellés propres au type de produit (« Trier par : », « Filtres ») sont en dur dans les
  composants, comme sur la fiche.

## Fichiers clés

| Fichier | Rôle |
|---|---|
| `app/produits/page.tsx` | Page boutique : lit les paramètres d'URL, compose filtres, tri, grille, pagination. |
| `app/produits/layout.tsx` | Coquille du segment : en-tête, pied de page, `CartProvider`, tiroir du panier. |
| `data/catalog.ts` | Les 15 produits du catalogue. |
| `data/shop.ts` | Nom et baseline de la boutique. |
| `lib/catalog.ts` | Facettes, filtrage, tri, pagination. Logique pure, testable. |
| `lib/money.ts` | `formatMoney()` : centimes → `249,00 €`. |
| `lib/stock-photos.ts` | Constructeurs d'URL Pexels et Unsplash, partagés avec la fiche. |
| `types/catalog.ts` | `CatalogProduct`, `CatalogFacets`, `CatalogFilters`, `CartLine`. |
| `features/catalog/product-card.tsx` | Carte de la grille : fondu au survol, morphing au clic. |
| `features/catalog/product-grid.tsx` | Grille animée : 2 colonnes jusqu'à `xl`, 3 au-delà ; réorganisation, entrées et sorties. |
| `features/catalog/filter-chips.tsx` | Pastilles interior : choix unique et choix multiple. |
| `features/catalog/like-button.tsx` | Coup de cœur, coin supérieur droit de la carte. |
| `features/catalog/favorites-context.tsx` | Favoris de la session, au-dessus de la grille. |
| `features/price/animated-amount.tsx` | Montant qui se compose à l'écran. Partagé par la grille, la fiche et le panier. |
| `components/interior/filter-grid.tsx` | Code de registry @interior, référence du report. **Ne pas réécrire.** |
| `features/catalog/quick-add-button.tsx` | Ajout express au panier depuis la carte. |
| `features/catalog/catalog-filters.tsx` | Colonne de filtres (≥ lg) et tiroir de filtres (< lg). |
| `features/catalog/sort-controls.tsx` | Pastilles de tri (bureau) et menu de tri (mobile). |
| `features/catalog/listing-pagination.tsx` | Pagination numérotée. |
| `features/catalog/use-view-transition-nav.ts` | Navigation avec View Transitions. |
| `features/cart/cart-context.tsx` | Panier local : lignes, quantités, ouverture du tiroir. |
| `features/cart/cart-drawer.tsx` | Tiroir du panier. |
| `features/cart/cart-button.tsx` | Icône panier avec pastille de comptage. |
| `components/site-header.tsx` | En-tête collant : logo, nav, recherche, compte, panier. |
| `components/site-footer.tsx` | Pied de page en quatre colonnes. |

## Les deux animations demandées

### Clic sur une carte : morphing de la photo

Relevé sur la démo, dans sa feuille de style :

```css
::view-transition-group(*.morph) { animation-duration: .45s; animation-timing-function: cubic-bezier(.2, 0, 0, 1); }
::view-transition-image-pair(*.morph) { animation-name: via-blur; }
@keyframes via-blur { 40% { filter: blur(2px); } }
```

Repris tel quel à la fin de `app/globals.css`, avec la garde `prefers-reduced-motion`.

Mécanique : la photo de la carte et le visuel principal de la fiche portent le même
`view-transition-name: fiche-media`. Sur la fiche il est statique, posé par les classes
`[view-transition-name:fiche-media] [view-transition-class:morph]` du
`ProductCarouselWrapper`. Sur la carte il n'est posé **qu'au clic**, via la classe
`.vt-fiche-media`, puis retiré : deux éléments portant le même nom sur une même page font
échouer la transition entière.

L'API `document.startViewTransition()` veut une promesse qui se résout quand le nouvel état
est peint, ce que le routeur App Router ne fournit pas. `use-view-transition-nav.ts` la
fabrique : la promesse est résolue par l'effet qui observe `usePathname()`, avec un délai de
sécurité de 700 ms si la navigation échoue — sous `::view-transition`, la page ne reçoit plus
les clics. C'est le mécanisme de `next-view-transitions`, écrit à la main pour ne pas ajouter
une dépendance de plus.

`view-transition-class` demande Chrome 125+. Ailleurs, les deux éléments portent quand même le
même nom et le navigateur joue sa transition par défaut, plus courte.

### Ouverture du tiroir : glissement court

Valeurs mesurées sur la démo puis reproduites à l'identique, vérifiées au navigateur :

| Élément | Démo YNS | Ici |
|---|---|---|
| Panneau, durée | 200 ms | 200 ms |
| Panneau, courbe | `cubic-bezier(0.4, 0, 0.2, 1)` | identique (`ease-in-out`) |
| Panneau, translation | 2,5 rem + fondu | identique |
| Panneau, largeur | 512 px (`sm:max-w-lg`) | identique |
| Voile, durée | 150 ms | 150 ms |
| Voile, couleur | `oklab(0 0 0 / 0.8)` | identique (`bg-black/80`) |
| Voile, flou | `blur(4px)` | identique (`backdrop-blur-xs`) |

Le glissement est volontairement court : le tiroir ne traverse pas l'écran, il se pose.

### Montants du panier qui roulent

`AnimatedAmount` (`features/price/animated-amount.tsx`) reprend la mécanique de
`@magicui/number-ticker` : une `MotionValue` tirée par un ressort (`damping: 60`,
`stiffness: 100`), et le texte écrit en impératif pour ne pas repasser par React à chaque
image. Le composant du registry n'a pas été installé — il formate en dur avec
`Intl.NumberFormat("en-US")`, donc « 249.00 », et son format n'est pas réglable depuis
l'extérieur.

**Périmètre arrêté le 2026-12-03 : le panier, et rien d'autre.** Les prix de la grille et
ceux de la fiche produit sont fixes ; l'animation y a été posée puis retirée le même jour.
Dans le tiroir, elle ne se déclenche **que sur un changement de montant** : les boutons
plus, moins et retirer. À l'ouverture du tiroir, les montants s'affichent tels quels.

Ce qui fait tenir cette règle :

- **Rien à l'apparition.** Le ressort démarre sur le montant courant ; seule une valeur
  *différente* le relance. Et comme le tiroir se démonte à la fermeture (Radix retire le
  contenu, vérifié), le rouvrir repart d'un état neuf : un article ajouté depuis la grille
  ne fait pas rouler le sous-total.
- **Le texte rendu par React est figé sur le premier montant** (`useState`, pas une ref :
  une ref ne se lit pas pendant le rendu). Les suivants viennent du ressort. Sans ce gel,
  React posait la valeur d'arrivée avant le roulement, et on la voyait deux fois.
- **Filet de sécurité `SETTLE_MS` (2,5 s).** Le ressort n'avance qu'avec les images du
  navigateur ; onglet en arrière-plan ou machine saturée, il se fige en route et laisse un
  montant faux. Passé ce délai, `spring.jump(amount)` l'arrête sur la valeur exacte. `jump`
  et non une écriture de texte : sinon une image tardive réécrit par-dessus une valeur de
  passage — c'est arrivé, le sous-total restait à `495,20 €` pour `498,00 €` dus.
- **`prefers-reduced-motion` coupe le ressort** : le montant change d'un coup.

Relevés au navigateur : plus → `249,00 → 452,96 → 498,00` ; moins → `498,00 → 295,30 →
257,16 → 249,00` ; retirer une ligne → le sous-total descend jusqu'à `279,00` ; réouverture
après ajout → `827,00 €` d'emblée, sans passage intermédiaire. La **fluidité** reste non
vérifiable ici, pour la raison dite plus bas : 2 images par seconde dans ce navigateur.

### Réorganisation des cartes au clic

Les pastilles de tri et celles du panneau de filtre poussent une nouvelle URL ; le serveur
renvoie la page suivante, et `ProductGrid` reçoit une nouvelle liste. Comme les clés sont les
identifiants produit, React garde les éléments survivants : `layout="position"` mesure l'écart
et le ressort `MOVE` les ramène à leur nouvelle place, pendant que les partants sortent en
`popLayout` et que les arrivants montent en `opacity 0 → 1, scale 0,97 → 1`.

Le `startTransition` autour de `router.push` est ce qui rend l'animation possible : sans lui,
l'ancienne grille disparaîtrait avant que la nouvelle arrive, et il n'y aurait rien à faire
glisser. La pastille, elle, glisse immédiatement au clic : elle dépend d'un état client, pas
de la réponse du serveur.

**Vérifié** : l'élément `<ul>` et les `<li>` survivent à la navigation (même nœud DOM), et
motion applique bien un décalage mesuré (jusqu'à 493 × 599 px relevés sur un tri). **Non
vérifié** : la fluidité. Le navigateur sans interface de Playwright ne délivre que 2 à 3
images par seconde, donc aucune animation n'est chronométrable dans cet environnement — même
limite que l'icône flamme de la fiche produit.

## Notes importantes

- **Toutes les cartes mènent à `/`.** Une seule fiche produit existe. `CatalogProduct.href`
  porte la destination : le jour où une route `/produit/[slug]` existera, c'est la seule
  ligne à changer par produit.
- **Le panier vit en mémoire.** Rien n'est persisté, rien n'est envoyé : le contenu disparaît
  au rechargement. Le bouton « Passer commande » est `disabled`.
- **L'en-tête et le pied de page sont posés sur le segment `/produits`**, pas sur
  `app/layout.tsx`, pour ne pas modifier la fiche produit existante. Les déplacer d'un cran
  les étendrait au site entier.
- **Les rubriques « Aide » et « Mentions » du pied de page sont du texte, pas des liens** :
  aucune de ces pages n'existe, et un lien mort vaut moins qu'un libellé honnête. Même
  raison pour l'icône « compte », qui porte une infobulle au lieu d'une destination.
- **`/produits` est rendue à la demande** (`ƒ` au build) parce qu'elle lit `searchParams`.
  L'original garde la vue par défaut statique et réécrit les vues filtrées vers une route
  séparée (`/products-filtered`). Optimisation non reprise : 15 produits en mémoire.
- **Les coups de cœur vivent en mémoire**, comme le panier : un rechargement les efface.
  Ils survivent en revanche à un tri, à un filtre et à un changement de page, parce que
  `FavoritesProvider` est monté dans le layout du segment, au-dessus de la grille.
- **Le bouton coup de cœur reste visible une fois activé.** Les deux boutons de la carte
  n'apparaissent qu'au survol à partir de `sm`, sauf celui-ci quand il est actif : un état
  qu'on ne voit pas est un état perdu.
- **Deux cartes par ligne dès le mobile**, décidé le 2026-12-03 : la grille de YNS passe à
  une colonne sous 640 px, pas la nôtre. La gouttière tombe à 16 px en dessous de `sm`
  (`gap-x-4 gap-y-8`), sinon les 32 px d'origine laisseraient 158 px par carte sur un
  écran de 390. Mesuré après coup : cartes de 166 px, aucun débordement horizontal.
  Les attributs `sizes` des images suivent (`(max-width: 1280px) 50vw, 33vw`).
- **Les pastilles de tri ne s'affichent qu'à partir de `lg`.** En dessous, c'est le menu
  déroulant de YNS qui reste : cinq pastilles sur 390 px prendraient deux lignes au-dessus
  de la grille.
- **Le catalogue mélange deux banques d'images.** Les photos ne montrent pas une gamme
  cohérente d'une même marque ; c'est le même compromis que sur la fiche produit.
