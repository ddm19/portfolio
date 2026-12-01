import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import './styles/global.scss';
import { initI18n, setLanguage } from './i18n';
import { PAGE_LOADERS } from './pages/loaders';
import { matchRoute } from './router/routes';
import App from './App';

config.autoAddCss = false;

const start = async () => {
  const { pathname } = window.location;
  const match = matchRoute(pathname) ?? { routeId: 'home' as const, lang: pathname.startsWith('/en') ? ('en' as const) : ('es' as const) };
  initI18n();
  const [{ default: Page }] = await Promise.all([PAGE_LOADERS[match.routeId](), setLanguage(match.lang)]);
  const app = (
    <StrictMode>
      <App initialRoute={match.routeId} initialLang={match.lang} initialPage={Page} />
    </StrictMode>
  );

  const container = document.getElementById('root')!;
  if (container.firstElementChild) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
};

start();
