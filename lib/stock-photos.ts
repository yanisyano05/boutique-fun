/**
 * Constructeurs d'URL pour les deux banques d'images autorisées dans
 * `next.config.ts`. Centralisés ici : la fiche produit et le catalogue
 * y puisent tous les deux.
 */

/** Photo Pexels, format paysage compressé. */
export const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

/** Photo Unsplash. `id` est donné sans le préfixe `photo-`, ajouté ici. */
export const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;
