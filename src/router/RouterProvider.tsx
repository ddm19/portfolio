import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { PAGE_LOADERS } from 'pages/loaders';
import { routeMeta } from 'seo/meta';
import { RouterContext } from './context';
import { matchRoute } from './routes';
import type { RouteId } from './routes';

interface RouterProviderProps {
  initialRoute: RouteId;
  initialPage: ComponentType;
  children: (Page: ComponentType) => ReactNode;
}

const setMeta = (selector: string, attribute: string, value: string) => {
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

export default function RouterProvider({ initialRoute, initialPage, children }: RouterProviderProps) {
  const { t, i18n } = useTranslation();
  const [route, setRoute] = useState({ id: initialRoute, Page: initialPage, hash: '' });
  const pendingScroll = useRef(false);

  const go = useCallback(async (url: URL, push: boolean) => {
    const id = matchRoute(url.pathname);
    if (!id) {
      window.location.assign(url.href);
      return;
    }
    const { default: Page } = await PAGE_LOADERS[id]();
    if (push) window.history.pushState({}, '', url.href);
    pendingScroll.current = true;
    setRoute({ id, Page, hash: url.hash });
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      if (!url.search) url.search = window.location.search;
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
    const meta = routeMeta(route.id, t);
    document.title = meta.title;
    document.documentElement.lang = i18n.language.startsWith('en') ? 'en' : 'es';
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', meta.url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', meta.url);
    setMeta('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow');
  }, [route.id, t, i18n.language]);

  const value = useMemo(() => ({ routeId: route.id, navigate }), [route.id, navigate]);

  return <RouterContext.Provider value={value}>{children(route.Page)}</RouterContext.Provider>;
}
