import type { TFunction } from 'i18next';
import type { Language } from '../i18n';
import { routePath } from 'router/routes';
import type { RouteId } from 'router/routes';

export const SITE_URL = 'https://www.thedm.es';

const OG_FILES: Record<RouteId, string> = {
  home: 'og-home',
  automation: 'og-automatizaciones',
  web: 'og-desarrollo-web',
  conditions: 'og-home',
};

export const ogImage = (routeId: RouteId, lang: Language) =>
  `${SITE_URL}/${OG_FILES[routeId]}${lang === 'en' ? '-en' : ''}.png`;

export const NOINDEX: RouteId[] = ['conditions'];

export const routeUrl = (routeId: RouteId, lang: Language) => `${SITE_URL}${routePath(routeId, lang)}`;

export const routeMeta = (routeId: RouteId, lang: Language, t: TFunction) => ({
  title: t(`seo.${routeId}.title`),
  description: t(`seo.${routeId}.description`),
  url: routeUrl(routeId, lang),
  noindex: NOINDEX.includes(routeId),
});
