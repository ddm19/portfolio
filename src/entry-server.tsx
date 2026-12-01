import { renderToString } from 'react-dom/server';
import { config } from '@fortawesome/fontawesome-svg-core';
import i18n, { initI18n } from './i18n';
import type { Language } from './i18n';
import commonEN from './locales/en/common.json';
import { buildHead } from './seo/head';
import { PAGES } from './router/routes';
import type { RouteId } from './router/routes';
import Home from './pages/Home';
import Automation from './pages/Automation';
import WebDevelopment from './pages/WebDevelopment';
import Conditions from './pages/Conditions';
import App from './App';

const COMPONENTS = { home: Home, automation: Automation, web: WebDevelopment, conditions: Conditions };

config.autoAddCss = false;

export const pages = PAGES;

export const render = (routeId: RouteId, lang: Language) => {
  initI18n();
  if (!i18n.hasResourceBundle('en', 'common')) i18n.addResourceBundle('en', 'common', commonEN);
  i18n.changeLanguage(lang);
  const html = renderToString(<App initialRoute={routeId} initialLang={lang} initialPage={COMPONENTS[routeId]} />);
  return { html, head: buildHead(routeId, lang) };
};
