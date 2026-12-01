import { ROUTES } from 'router/routes';
import type { RouteId } from 'router/routes';
import { SECTION_IDS } from './sections';

const PAGE_SECTIONS: Record<RouteId, string[]> = {
  home: [SECTION_IDS.projects, SECTION_IDS.about, SECTION_IDS.contact],
  automation: [SECTION_IDS.contact],
  web: [SECTION_IDS.projects, SECTION_IDS.contact],
  conditions: [],
};

const sectionHref = (current: RouteId, section: string) =>
  PAGE_SECTIONS[current].includes(section) ? `#${section}` : `/#${section}`;

export type NavKey = 'home' | 'automation' | 'web' | 'projects' | 'about' | 'contact';

export const navItems = (current: RouteId): { key: NavKey; href: string; route?: RouteId }[] => [
  { key: 'home', href: ROUTES.home, route: 'home' },
  { key: 'automation', href: ROUTES.automation, route: 'automation' },
  { key: 'web', href: ROUTES.web, route: 'web' },
  { key: 'projects', href: sectionHref(current, SECTION_IDS.projects) },
  { key: 'about', href: sectionHref(current, SECTION_IDS.about) },
  { key: 'contact', href: sectionHref(current, SECTION_IDS.contact) },
];
