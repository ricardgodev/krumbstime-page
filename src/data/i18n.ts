export const INSTAGRAM = 'https://www.instagram.com/krumbstime.gdl';

export const ZONES = ['Zapopan Centro', 'Providencia', 'Chapalita', 'Paseos del Sol', 'Las Fuentes', 'La Calma', 'El Cerro del Tesoro'];

export const PHOTOS = ['pan-de-muerto', 'tarta-vasca', 'pound-cake-lavanda', 'barra-coco', 'choux-corazon', 'rosca-sabores'];

export type Lang = 'es' | 'en' | 'fr' | 'it';
export const langs: { code: Lang; label: string; path: string }[] = [
  { code: 'es', label: 'ES', path: '/' },
  { code: 'en', label: 'EN', path: '/en/' },
  { code: 'fr', label: 'FR', path: '/fr/' },
  { code: 'it', label: 'IT', path: '/it/' },
];

type T = {
  title: string; description: string; tagline: string; cta: string;
  badges: string[];
  menuTitle: string; menuNote: string;
  products: { name: string; desc: string }[];
  seasonalTitle: string; seasonal: string;
  howTitle: string; steps: string[];
  zoneTitle: string; zone: string; pickup: string;
  payTitle: string; pay: string[];
  allergenTitle: string; allergen: string;
  slogan: string; galleryTitle: string; galleryNote: string; gallery: string[];
  privacy: string; terms: string;
  placeholder: string; footer: string; notFound: string; home: string;
};

export const t: Record<Lang, T> = {
  es: {
    privacy: 'Aviso de privacidad', terms: 'Términos de pedido',
    slogan: 'Tiempo de algo delicioso', galleryTitle: 'De nuestra cocina', galleryNote: 'Fotos reales de pedidos y especiales de temporada.',
    gallery: ['Pan de muerto', 'Tarta vasca', 'Pound cake de lavanda', 'Barra de coco', 'Choux de corazón con chocolate', 'Rosca de Reyes en varios sabores'],
    title: 'KrumbsTime GDL — Repostería casera en Guadalajara',
    description: 'Rollos de canela, brownies, pay de manzana, strudel y pay de coco hechos en casa. Entrega a domicilio en Guadalajara y Zapopan.',
    tagline: 'Repostería casera, horneada con cariño y entregada a tu puerta en Guadalajara y Zapopan.',
    cta: 'Pide por Instagram',
    badges: ['Hecho en casa', 'Solo entrega a domicilio', 'Pedidos 24/7'],
    menuTitle: 'Menú', menuNote: 'Precios y tamaños por mensaje directo.',
    products: [
      { name: 'Rollos de canela', desc: 'Suaves, esponjosos y con glaseado.' },
      { name: 'Brownies', desc: 'Chocolate intenso, centro húmedo.' },
      { name: 'Pay de manzana', desc: 'Masa hojaldrada y manzana con canela.' },
      { name: 'Strudel de manzana', desc: 'Capas crujientes y relleno especiado.' },
      { name: 'Pay de coco', desc: 'Cremoso, con coco tostado.' },
    ],
    seasonalTitle: 'Especiales de temporada',
    seasonal: 'En fechas especiales y días festivos preparamos sabores de temporada. Síguenos en Instagram para enterarte.',
    howTitle: 'Cómo pedir',
    steps: ['Escríbenos por Instagram con lo que se te antoja.', 'Te confirmamos precio, fecha y punto de entrega.', 'Recibe tu pedido y disfruta.'],
    zoneTitle: 'Zona de entrega', zone: 'Guadalajara y Zapopan.',
    pickup: 'Sin punto fijo de recogida: acordamos un punto de entrega contigo.',
    payTitle: 'Formas de pago', pay: ['Efectivo', 'Tarjeta', 'Transferencia', 'PayPal'],
    allergenTitle: 'Alérgenos',
    allergen: 'Nuestros productos contienen trigo (gluten), huevo y lácteos, y se preparan en una cocina donde se manejan nueces. Pregúntanos antes de pedir si tienes alguna alergia.',
    placeholder: 'Texto provisional', footer: 'Sitio por RKD Labs', notFound: 'Página no encontrada.', home: 'Volver al inicio',
  },
  en: {
    privacy: 'Privacy', terms: 'Ordering terms',
    slogan: 'Time for something delicious', galleryTitle: 'From our kitchen', galleryNote: 'Real photos of past orders and seasonal specials.',
    gallery: ['Pan de muerto', 'Basque cheesecake', 'Lavender pound cake', 'Coconut shortcake bar', 'Chocolate heart choux', 'Rosca de Reyes in several flavours'],
    title: 'KrumbsTime GDL — Home-made bakery in Guadalajara',
    description: 'Home-made cinnamon rolls, brownies, apple pie, strudel and coconut pie. Delivered in Guadalajara and Zapopan.',
    tagline: 'Home-made baking, made with love and delivered to your door in Guadalajara and Zapopan.',
    cta: 'Order on Instagram',
    badges: ['Home-made', 'Delivery only', 'Orders 24/7'],
    menuTitle: 'Menu', menuNote: 'Prices and sizes by direct message.',
    products: [
      { name: 'Cinnamon rolls', desc: 'Soft, fluffy and glazed.' },
      { name: 'Brownies', desc: 'Rich chocolate, fudgy centre.' },
      { name: 'Apple pie', desc: 'Flaky crust, cinnamon apples.' },
      { name: 'Apple strudel', desc: 'Crisp layers, spiced filling.' },
      { name: 'Coconut pie', desc: 'Creamy, with toasted coconut.' },
    ],
    seasonalTitle: 'Seasonal specials',
    seasonal: 'For holidays and special dates we bake seasonal flavours. Follow us on Instagram to hear first.',
    howTitle: 'How to order',
    steps: ['Message us on Instagram with what you fancy.', 'We confirm price, date and meeting point.', 'Get your order and enjoy.'],
    zoneTitle: 'Delivery area', zone: 'Guadalajara and Zapopan.',
    pickup: 'No fixed pickup point: we agree on a delivery spot with you.',
    payTitle: 'Payment', pay: ['Cash', 'Card', 'Bank transfer', 'PayPal'],
    allergenTitle: 'Allergens',
    allergen: 'Our products contain wheat (gluten), eggs and dairy, and are made in a kitchen that handles nuts. Ask us before ordering if you have any allergy.',
    placeholder: 'Placeholder text', footer: 'Site by RKD Labs', notFound: 'Page not found.', home: 'Back home',
  },
  fr: {
    privacy: 'Confidentialité (EN)', terms: 'Conditions (EN)',
    slogan: 'L’heure de quelque chose de délicieux', galleryTitle: 'De notre cuisine', galleryNote: 'Vraies photos de commandes et de spécialités de saison.',
    gallery: ['Pan de muerto', 'Cheesecake basque', 'Cake à la lavande', 'Barre à la noix de coco', 'Chou cœur au chocolat', 'Rosca de Reyes en plusieurs saveurs'],
    title: 'KrumbsTime GDL — Pâtisserie maison à Guadalajara',
    description: 'Roulés à la cannelle, brownies, tarte aux pommes, strudel et tarte à la noix de coco faits maison. Livraison à Guadalajara et Zapopan.',
    tagline: 'Pâtisserie maison, faite avec amour et livrée chez vous à Guadalajara et Zapopan.',
    cta: 'Commander sur Instagram',
    badges: ['Fait maison', 'Livraison uniquement', 'Commandes 24h/24'],
    menuTitle: 'Menu', menuNote: 'Prix et formats par message privé.',
    products: [
      { name: 'Roulés à la cannelle', desc: 'Moelleux, aériens et glacés.' },
      { name: 'Brownies', desc: 'Chocolat intense, cœur fondant.' },
      { name: 'Tarte aux pommes', desc: 'Pâte feuilletée, pommes à la cannelle.' },
      { name: 'Strudel aux pommes', desc: 'Couches croustillantes, garniture épicée.' },
      { name: 'Tarte à la noix de coco', desc: 'Crémeuse, noix de coco grillée.' },
    ],
    seasonalTitle: 'Spécialités de saison',
    seasonal: 'Pour les fêtes et les dates spéciales, nous préparons des saveurs de saison. Suivez-nous sur Instagram.',
    howTitle: 'Comment commander',
    steps: ['Écrivez-nous sur Instagram.', 'Nous confirmons le prix, la date et le point de rencontre.', 'Recevez votre commande et régalez-vous.'],
    zoneTitle: 'Zone de livraison', zone: 'Guadalajara et Zapopan.',
    pickup: 'Pas de point de retrait fixe : nous convenons ensemble d’un lieu de livraison.',
    payTitle: 'Paiement', pay: ['Espèces', 'Carte', 'Virement', 'PayPal'],
    allergenTitle: 'Allergènes',
    allergen: 'Nos produits contiennent du blé (gluten), des œufs et des produits laitiers, et sont préparés dans une cuisine où l’on manipule des fruits à coque. Demandez-nous avant de commander en cas d’allergie.',
    placeholder: 'Texte provisoire', footer: 'Site par RKD Labs', notFound: 'Page introuvable.', home: 'Retour à l’accueil',
  },
  it: {
    privacy: 'Privacy (EN)', terms: 'Termini (EN)',
    slogan: 'È l’ora di qualcosa di delizioso', galleryTitle: 'Dalla nostra cucina', galleryNote: 'Foto reali di ordini e speciali di stagione.',
    gallery: ['Pan de muerto', 'Cheesecake basca', 'Plumcake alla lavanda', 'Barretta al cocco', 'Bignè a cuore al cioccolato', 'Rosca de Reyes in vari gusti'],
    title: 'KrumbsTime GDL — Pasticceria fatta in casa a Guadalajara',
    description: 'Girelle alla cannella, brownie, torta di mele, strudel e torta al cocco fatti in casa. Consegna a Guadalajara e Zapopan.',
    tagline: 'Pasticceria fatta in casa, preparata con amore e consegnata a domicilio a Guadalajara e Zapopan.',
    cta: 'Ordina su Instagram',
    badges: ['Fatto in casa', 'Solo consegna', 'Ordini 24/7'],
    menuTitle: 'Menù', menuNote: 'Prezzi e formati via messaggio diretto.',
    products: [
      { name: 'Girelle alla cannella', desc: 'Soffici e glassate.' },
      { name: 'Brownie', desc: 'Cioccolato intenso, cuore morbido.' },
      { name: 'Torta di mele', desc: 'Pasta friabile, mele alla cannella.' },
      { name: 'Strudel di mele', desc: 'Strati croccanti, ripieno speziato.' },
      { name: 'Torta al cocco', desc: 'Cremosa, con cocco tostato.' },
    ],
    seasonalTitle: 'Speciali di stagione',
    seasonal: 'Per le feste e le date speciali prepariamo gusti di stagione. Seguici su Instagram.',
    howTitle: 'Come ordinare',
    steps: ['Scrivici su Instagram.', 'Confermiamo prezzo, data e punto d’incontro.', 'Ricevi il tuo ordine e buon appetito.'],
    zoneTitle: 'Zona di consegna', zone: 'Guadalajara e Zapopan.',
    pickup: 'Nessun punto di ritiro fisso: concordiamo insieme un luogo di consegna.',
    payTitle: 'Pagamento', pay: ['Contanti', 'Carta', 'Bonifico', 'PayPal'],
    allergenTitle: 'Allergeni',
    allergen: 'I nostri prodotti contengono grano (glutine), uova e latticini, e sono preparati in una cucina dove si usano frutta a guscio. Chiedici prima di ordinare se hai allergie.',
    placeholder: 'Testo provvisorio', footer: 'Sito di RKD Labs', notFound: 'Pagina non trovata.', home: 'Torna alla home',
  },
};
