export type RouteId = 'home' | 'automation' | 'web' | 'conditions';

export const ROUTES: Record<RouteId, string> = {
  home: '/',
  automation: '/automatizaciones',
  web: '/desarrollo-web',
  conditions: '/condiciones',
};

export const ROUTE_IDS = Object.keys(ROUTES) as RouteId[];

export const matchRoute = (pathname: string): RouteId | null => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return ROUTE_IDS.find((id) => ROUTES[id] === clean) ?? null;
};
