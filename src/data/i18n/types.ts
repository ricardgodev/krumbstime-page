export type Lang = 'es' | 'en' | 'fr' | 'it';

/** All user-facing copy for one language of the landing page. */
export interface Copy {
  // SEO
  title: string;
  description: string;
  // Hero
  slogan: string;
  tagline: string;
  cta: string;
  badges: string[];
  // Menu
  menuTitle: string;
  menuNote: string;
  products: { name: string; desc: string }[];
  // Gallery (captions in the same order as data/photos.ts)
  galleryTitle: string;
  galleryNote: string;
  gallery: string[];
  // Seasonal, ordering, delivery, payment, allergens
  seasonalTitle: string;
  seasonal: string;
  howTitle: string;
  steps: string[];
  zoneTitle: string;
  zone: string;
  pickup: string;
  payTitle: string;
  pay: string[];
  allergenTitle: string;
  allergen: string;
  // Chrome
  skip: string;
  langNav: string;
  privacy: string;
  terms: string;
  footer: string;
  notFound: string;
  home: string;
}
