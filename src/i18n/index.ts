import { ui, type UI } from './ui';

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/** Rutas equivalentes en cada idioma. Las rutas en español son las del sitio actual. */
export const routes = {
  home: { es: '/', en: '/en' },
  services: { es: '/servicios', en: '/en/services' },
  vdi: { es: '/servicios/torrdesk-vdi', en: '/en/services/torrdesk-vdi' },
  glpi: { es: '/servicios/torrdesk-glpi', en: '/en/services/torrdesk-glpi' },
  cases: { es: '/casos', en: '/en/case-studies' },
  blog: { es: '/blog', en: '/en/blog' },
  about: { es: '/nosotros', en: '/en/about' },
  contact: { es: '/contacto', en: '/en/contact' },
  privacy: { es: '/politica-de-privacidad', en: '/en/privacy-policy' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export function path(key: RouteKey, lang: Lang, slug?: string) {
  const base = routes[key][lang];
  return slug ? `${base}/${slug}` : base;
}

export function t(lang: Lang): UI {
  return ui[lang];
}

/** Devuelve "es" o "en" a partir del id de una entrada de contenido ("es/mi-post"). */
export function entryLang(id: string): Lang {
  return id.startsWith('en/') ? 'en' : 'es';
}

/** "es/mi-post" -> "mi-post" */
export function entrySlug(id: string) {
  return id.replace(/^(es|en)\//, '');
}

export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'es' ? 'es-PE' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
