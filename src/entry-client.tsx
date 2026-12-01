import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import './styles/global.scss';
import i18n, { detectLanguage, initI18n, setLanguage, storeLanguage } from './i18n';
import type { Language } from './i18n';
import { PAGE_LOADERS } from './pages/loaders';
import { matchRoute } from './router/routes';
import App from './App';

config.autoAddCss = false;

const start = async () => {
  const language = detectLanguage();
  initI18n();
  if (language !== 'es') await setLanguage(language);
  storeLanguage(language);
  i18n.on('languageChanged', (lng) => storeLanguage(lng as Language));

  const routeId = matchRoute(window.location.pathname) ?? 'home';
  const { default: Page } = await PAGE_LOADERS[routeId]();
  const app = (
    <StrictMode>
      <App initialRoute={routeId} initialPage={Page} />
    </StrictMode>
  );

  const container = document.getElementById('root')!;
  if (container.firstElementChild && language === 'es') {
    hydrateRoot(container, app);
  } else {
    container.textContent = '';
    createRoot(container).render(app);
  }
  requestAnimationFrame(() => document.documentElement.classList.remove('lang-pending'));
};

start();
