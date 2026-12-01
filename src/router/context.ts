import { createContext, useContext } from 'react';
import type { Language } from '../i18n';
import { routePath } from './routes';
import type { RouteId } from './routes';

export interface RouterState {
  routeId: RouteId;
  lang: Language;
  navigate: (href: string) => void;
}

export const RouterContext = createContext<RouterState>({ routeId: 'home', lang: 'es', navigate: () => undefined });

export const useRouter = () => useContext(RouterContext);

export const usePath = () => {
  const { lang } = useRouter();
  return (routeId: RouteId, hash = '') => `${routePath(routeId, lang)}${hash}`;
};
