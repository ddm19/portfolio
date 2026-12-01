import type { Language } from '../i18n';

export type RouteId = 'home' | 'automation' | 'web' | 'conditions';

export const ROUTE_IDS: RouteId[] = ['home', 'automation', 'web', 'conditions'];

export const LANGUAGES: Language[] = ['es', 'en'];

const PATHS: Record<Language, Record<RouteId, string>> = {
  es: {
    home: '/',
    automation: '/automatizaciones',
    web: '/desarrollo-web',
    conditions: '/condiciones',
  },
  en: {
    home: '/en',
    automation: '/en/automation',
    web: '/en/web-development',
    conditions: '/en/terms',
  },
};

export const routePath = (routeId: RouteId, lang: Language) => PATHS[lang][routeId];

export interface MatchedRoute {
  routeId: RouteId;
  lang: Language;
}

export const matchRoute = (pathname: string): MatchedRoute | null => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  for (const lang of LANGUAGES) {
    const routeId = ROUTE_IDS.find((id) => PATHS[lang][id] === clean);
    if (routeId) return { routeId, lang };
  }
  return null;
};

export const PAGES = LANGUAGES.flatMap((lang) => ROUTE_IDS.map((routeId) => ({ routeId, lang, path: routePath(routeId, lang) })));
