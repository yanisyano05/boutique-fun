import type { Product } from '@/types/product';
import { pexels, unsplash } from '@/lib/stock-photos';

export const PRODUCT: Product = {
  id: 'sac-a-dos-marceau',
  brand: 'Atelier Bastide',
  name: 'Sac à dos Marceau',
  category: 'Sac à dos en cuir pleine fleur',
  description:
    'Cuir pleine fleur à tannage végétal, cousu point sellier sur les zones de tension. ' +
    'Dos matelassé, compartiment ordinateur suspendu et ouverture zippée sur toute la hauteur.',
  price: 24900,
  compareAtPrice: 29900,
  currency: 'EUR',
  locale: 'fr-FR',
  sizes: ['13"', '15"', '16"'],
  colors: [
    {
      id: 'marceau-cognac',
      color: 'Cognac',
      swatch: '#8A5A2B',
      imagesUrl: [
        pexels(17426951),
        pexels(17426948),
        pexels(12032822),
        pexels(17426950),
      ],
      sizes: ['13"', '15"', '16"'],
    },
    {
      id: 'marceau-noir',
      color: 'Noir',
      swatch: '#16161A',
      imagesUrl: [
        unsplash('1622560481979-f5b0174242a0'),
        unsplash('1642375352724-8b523c67b8be'),
        unsplash('1668954443591-ea2072a6b4b0'),
        unsplash('1541267732407-8f72c182cf11'),
      ],
      sizes: ['13"', '15"', '16"'],
    },
    {
      id: 'marceau-bordeaux',
      color: 'Bordeaux',
      swatch: '#7C3340',
      imagesUrl: [
        unsplash('1622560480605-d83c853bc5c3'),
        unsplash('1622560480654-d96214fdc887'),
        unsplash('1622560257067-108402fcedc0'),
        unsplash('1622560482379-c9813322e95a'),
      ],
      sizes: ['13"', '15"'],
    },
    {
      id: 'marceau-kaki',
      color: 'Kaki toile cirée',
      swatch: '#6B6E55',
      imagesUrl: [
        unsplash('1577733975197-3b950ca5cabe'),
        unsplash('1577733966973-d680bffd2e80'),
        pexels(9630186),
        pexels(25860811),
      ],
      sizes: ['15"', '16"'],
    },
  ],
  details: [
    {
      id: 'matieres',
      title: 'Matières et entretien',
      body:
        'Cuir de vachette pleine fleur 1,6 mm, tannage végétal, doublure en coton recyclé, ' +
        'fermetures laiton. Le coloris Kaki est en toile cirée 18 oz à renforts de cuir. ' +
        'Nourrir le cuir deux fois par an ; la toile cirée se brosse à sec, jamais en machine.',
    },
    {
      id: 'format',
      title: 'Format et capacité',
      body:
        '22 litres, 44 × 30 × 14 cm, 1,3 kg à vide. Le format annoncé est la diagonale ' +
        "d'ordinateur que le compartiment suspendu accepte : 13, 15 ou 16 pouces. " +
        'Deux poches intérieures plates, une poche arrière zippée contre le dos.',
    },
    {
      id: 'livraison',
      title: 'Livraison et retours',
      body:
        'Expédition sous 48 heures ouvrées, livraison en France métropolitaine en 2 à 4 jours. ' +
        'Retour gratuit sous 30 jours si le sac n’a pas été chargé. Coutures et fermetures ' +
        'garanties 5 ans, réparation en atelier avant remplacement.',
    },
  ],
  rating: 4.6,
  reviewCount: 212,
};
