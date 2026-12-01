import { createContext, useContext } from 'react';
import type { RouteId } from './routes';

export interface RouterState {
  routeId: RouteId;
  navigate: (href: string) => void;
}

export const RouterContext = createContext<RouterState>({ routeId: 'home', navigate: () => undefined });

export const useRouter = () => useContext(RouterContext);
