import type { Copy, Lang } from './types';
import { es } from './es';
import { en } from './en';
import { fr } from './fr';
import { it } from './it';

export type { Copy, Lang };

export const copy: Record<Lang, Copy> = { es, en, fr, it };

export const langs: { code: Lang; label: string; name: string; path: string; locale: string }[] = [
  { code: 'es', label: 'ES', name: 'Español', path: '/', locale: 'es_MX' },
  { code: 'en', label: 'EN', name: 'English', path: '/en/', locale: 'en_US' },
  { code: 'fr', label: 'FR', name: 'Français', path: '/fr/', locale: 'fr_FR' },
  { code: 'it', label: 'IT', name: 'Italiano', path: '/it/', locale: 'it_IT' },
];

export const langOf = (code: Lang) => langs.find((l) => l.code === code)!;

/** Legal pages exist in Spanish (governing) and English; other languages link to English. */
export const legalPath = (lang: Lang, kind: 'privacy' | 'terms') =>
  lang === 'es' ? `/${kind}/` : `/en/${kind}/`;
