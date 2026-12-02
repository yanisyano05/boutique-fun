import type { Product } from '@/types/product';

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const PRODUCT: Product = {
  id: 'ensemble-aurore',
  brand: 'Dentellemoi',
  name: 'Ensemble Aurore',
  category: 'Ensemble soutien-gorge et culotte',
  description:
    'Dentelle de Calais rebrodée, armatures gainées et dos ajustable sur trois rangs. ' +
    'Le bonnet est doublé de tulle pour un maintien net sans rembourrage.',
  price: 8900,
  compareAtPrice: 11900,
  currency: 'EUR',
  locale: 'fr-FR',
  sizes: ['85A', '85B', '90B', '90C', '95C', '95D'],
  colors: [
    {
      id: 'aurore-noir-nuit',
      color: 'Noir nuit',
      swatch: '#15131A',
      imagesUrl: [
        pexels(9162887),
        pexels(6675841),
        pexels(6675834),
        pexels(6675844),
        pexels(6675851),
        pexels(6675842),
      ],
      sizes: ['85A', '85B', '90B', '90C', '95C', '95D'],
    },
    {
      id: 'aurore-bordeaux',
      color: 'Bordeaux',
      swatch: '#6B1F2E',
      imagesUrl: [
        pexels(6675831),
        pexels(9111565),
        pexels(9162886),
        pexels(6675839),
      ],
      sizes: ['85B', '90B', '90C', '95C'],
    },
    {
      id: 'aurore-creme-poudre',
      color: 'Crème poudré',
      swatch: '#EADFD3',
      imagesUrl: [
        pexels(9162889),
        pexels(10457194),
        pexels(4998010),
        pexels(5405606),
        pexels(5405607),
      ],
      sizes: ['85A', '85B', '90B'],
    },
    {
      id: 'aurore-cannelle',
      color: 'Cannelle',
      swatch: '#A8683C',
      imagesUrl: [
        pexels(10457213),
        pexels(6794048),
        pexels(4314754),
        pexels(4374510),
      ],
      sizes: ['90C', '95C', '95D'],
    },
  ],
  details: [
    {
      id: 'matieres',
      title: 'Matières et entretien',
      body:
        'Dentelle de Calais 82 % polyamide, 18 % élasthanne. Doublure de bonnet en tulle. ' +
        'Lavage à la main à 30 °C, sans assouplissant, séchage à plat. Pas de sèche-linge : ' +
        "la chaleur détend l'élasthanne et le bonnet perd sa tenue.",
    },
    {
      id: 'coupe',
      title: 'Coupe et taille',
      body:
        "L'ensemble taille normalement. Dos ajustable sur trois rangs, bretelles réglables et " +
        'amovibles. Entre deux tours de dos, prenez le plus petit : les agrafes offrent quatre ' +
        'centimètres de réglage.',
    },
    {
      id: 'livraison',
      title: 'Livraison et retours',
      body:
        'Expédition sous 48 heures ouvrées, livraison en France métropolitaine en 2 à 4 jours. ' +
        'Retour gratuit sous 30 jours, hors articles portés : pour des raisons d’hygiène, la ' +
        'culotte doit conserver sa bande de protection.',
    },
  ],
  rating: 4.7,
  reviewCount: 128,
};
