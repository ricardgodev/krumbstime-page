import { copy, langOf, type Lang } from './i18n';
import { site } from './site';

/** schema.org Bakery for the home page of each language. City-level address only. */
export function bakeryJsonLd(lang: Lang) {
  const t = copy[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    '@id': `${site.url}/#bakery`,
    name: site.name,
    slogan: t.slogan,
    description: t.description,
    url: new URL(langOf(lang).path, site.url).href,
    inLanguage: lang,
    image: site.url + site.ogImage,
    logo: site.url + '/img/logo-mark.svg',
    sameAs: [site.instagram],
    address: { '@type': 'PostalAddress', addressLocality: 'Guadalajara', addressRegion: 'Jalisco', addressCountry: 'MX' },
    areaServed: [...site.areaServed, ...site.zones].map((name) => ({ '@type': 'Place', name })),
    paymentAccepted: site.payment.join(', '),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    hasMenu: {
      '@type': 'Menu',
      hasMenuSection: {
        '@type': 'MenuSection',
        name: t.menuTitle,
        hasMenuItem: t.products.map((p) => ({ '@type': 'MenuItem', name: p.name, description: p.desc })),
      },
    },
  };
}
