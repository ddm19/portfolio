import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { setLanguage } from '../i18n';
import type { Language } from '../i18n';
import { PAGE_LOADERS } from 'pages/loaders';
import { routeMeta, routeUrl } from 'seo/meta';
import { RouterContext } from './context';
import { matchRoute } from './routes';
import type { RouteId } from './routes';

interface RouterProviderProps {
  initialRoute: RouteId;
  initialLang: Language;
  initialPage: ComponentType;
  children: (Page: ComponentType) => ReactNode;
}

const setAttribute = (selector: string, attribute: string, value: string) => {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
};

const scrollToHash = (hash: string, behavior: ScrollBehavior) => {
  const id = decodeURIComponent(hash.replace('#', ''));
  const target = id ? document.getElementById(id) : null;
  if (target) {
    target.scrollIntoView({ behavior });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
};

export default function RouterProvider({ initialRoute, initialLang, initialPage, children }: RouterProviderProps) {
  const { t } = useTranslation();
  const [route, setRoute] = useState({ id: initialRoute, lang: initialLang, Page: initialPage, hash: '' });
  const pendingScroll = useRef(false);

  const go = useCallback(async (url: URL, push: boolean) => {
    const match = matchRoute(url.pathname);
    if (!match) {
      window.location.assign(url.href);
      return;
    }
    const [{ default: Page }] = await Promise.all([PAGE_LOADERS[match.routeId](), setLanguage(match.lang)]);
    if (push) window.history.pushState({}, '', url.href);
    pendingScroll.current = true;
    setRoute({ id: match.routeId, lang: match.lang, Page, hash: url.hash });
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname) {
        window.history.pushState({}, '', url.href);
        scrollToHash(url.hash, 'smooth');
        return;
      }
      go(url, true);
    },
    [go],
  );

  useEffect(() => {
    const onPopState = () => go(new URL(window.location.href), false);
    window.addEventListener('popstate', onPopState);
    if (window.location.hash) scrollToHash(window.location.hash, 'instant');
    return () => window.removeEventListener('popstate', onPopState);
  }, [go]);

  useLayoutEffect(() => {
    if (!pendingScroll.current) return;
    pendingScroll.current = false;
    scrollToHash(route.hash, 'instant');
  }, [route]);

  useEffect(() => {
    const meta = routeMeta(route.id, route.lang, t);
    document.title = meta.title;
    document.documentElement.lang = route.lang;
    setAttribute('meta[name="description"]', 'content', meta.description);
    setAttribute('link[rel="canonical"]', 'href', meta.url);
    setAttribute('link[hreflang="es"]', 'href', routeUrl(route.id, 'es'));
    setAttribute('link[hreflang="en"]', 'href', routeUrl(route.id, 'en'));
    setAttribute('link[hreflang="x-default"]', 'href', routeUrl(route.id, 'es'));
    setAttribute('meta[property="og:title"]', 'content', meta.title);
    setAttribute('meta[property="og:description"]', 'content', meta.description);
    setAttribute('meta[property="og:url"]', 'content', meta.url);
    setAttribute('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow');
  }, [route.id, route.lang, t]);

  const value = useMemo(() => ({ routeId: route.id, lang: route.lang, navigate }), [route.id, route.lang, navigate]);

  return <RouterContext.Provider value={value}>{children(route.Page)}</RouterContext.Provider>;
}
