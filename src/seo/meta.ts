import type { TFunction } from 'i18next';
import { ROUTES } from 'router/routes';
import type { RouteId } from 'router/routes';

export const SITE_URL = 'https://www.thedm.es';
export const OG_IMAGES: Record<RouteId, string> = {
  home: `${SITE_URL}/og-home.png`,
  automation: `${SITE_URL}/og-automatizaciones.png`,
  web: `${SITE_URL}/og-desarrollo-web.png`,
  conditions: `${SITE_URL}/og-home.png`,
};

export const NOINDEX: RouteId[] = ['conditions'];

export const routeUrl = (routeId: RouteId) => `${SITE_URL}${ROUTES[routeId] === '/' ? '/' : ROUTES[routeId]}`;

export const routeMeta = (routeId: RouteId, t: TFunction) => ({
  title: t(`seo.${routeId}.title`),
  description: t(`seo.${routeId}.description`),
  url: routeUrl(routeId),
  noindex: NOINDEX.includes(routeId),
});
