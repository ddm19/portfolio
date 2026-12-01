import type { Language } from '../i18n';
import { routePath } from 'router/routes';
import type { RouteId } from 'router/routes';
import { SECTION_IDS } from './sections';

const PAGE_SECTIONS: Record<RouteId, string[]> = {
  home: [SECTION_IDS.projects, SECTION_IDS.about, SECTION_IDS.contact],
  automation: [SECTION_IDS.contact],
  web: [SECTION_IDS.projects, SECTION_IDS.contact],
  conditions: [],
};

const sectionHref = (current: RouteId, lang: Language, section: string) =>
  PAGE_SECTIONS[current].includes(section) ? `#${section}` : `${routePath('home', lang)}#${section}`;

export type NavKey = 'home' | 'automation' | 'web' | 'projects' | 'about' | 'contact';

export const navItems = (current: RouteId, lang: Language): { key: NavKey; href: string; route?: RouteId }[] => [
  { key: 'home', href: routePath('home', lang), route: 'home' },
  { key: 'automation', href: routePath('automation', lang), route: 'automation' },
  { key: 'web', href: routePath('web', lang), route: 'web' },
  { key: 'projects', href: sectionHref(current, lang, SECTION_IDS.projects) },
  { key: 'about', href: sectionHref(current, lang, SECTION_IDS.about) },
  { key: 'contact', href: sectionHref(current, lang, SECTION_IDS.contact) },
];
