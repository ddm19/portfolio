import type { ComponentType } from 'react';
import type { RouteId } from 'router/routes';

export const PAGE_LOADERS: Record<RouteId, () => Promise<{ default: ComponentType }>> = {
  home: () => import('./Home'),
  automation: () => import('./Automation'),
  web: () => import('./WebDevelopment'),
  conditions: () => import('./Conditions'),
};
