import { renderToString } from 'react-dom/server';
import { config } from '@fortawesome/fontawesome-svg-core';
import { initI18n } from './i18n';
import { buildHead } from './seo/head';
import { ROUTE_IDS } from './router/routes';
import type { RouteId } from './router/routes';
import Home from './pages/Home';
import Automation from './pages/Automation';
import WebDevelopment from './pages/WebDevelopment';
import Conditions from './pages/Conditions';
import App from './App';

const PAGES = { home: Home, automation: Automation, web: WebDevelopment, conditions: Conditions };

config.autoAddCss = false;

export const routes = ROUTE_IDS;

export const render = (routeId: RouteId) => {
  initI18n();
  const html = renderToString(<App initialRoute={routeId} initialPage={PAGES[routeId]} />);
  return { html, head: buildHead(routeId) };
};
