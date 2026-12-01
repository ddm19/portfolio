import i18n from '../i18n';
import type { Language } from '../i18n';
import type { RouteId } from 'router/routes';
import { ogImage, routeMeta, routeUrl } from './meta';
import { BRAND, buildSchema } from './schema';

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

const LOCALES: Record<Language, string> = { es: 'es_ES', en: 'en_GB' };

export const buildHead = (routeId: RouteId, lang: Language) => {
  const t = i18n.getFixedT(lang);
  const meta = routeMeta(routeId, lang, t);
  const image = ogImage(routeId, lang);
  const imageAlt = t(`seo.${routeId}.imageAlt`);
  const schema = buildSchema(routeId, lang, t);
  const other: Language = lang === 'es' ? 'en' : 'es';

  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${meta.url}" />`,
    `<link rel="alternate" hreflang="es" href="${routeUrl(routeId, 'es')}" />`,
    `<link rel="alternate" hreflang="en" href="${routeUrl(routeId, 'en')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${routeUrl(routeId, 'es')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(BRAND)}" />`,
    `<meta property="og:locale" content="${LOCALES[lang]}" />`,
    `<meta property="og:locale:alternate" content="${LOCALES[other]}" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta property="og:url" content="${meta.url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(meta.title)}" />`,
    `<meta name="twitter:description" content="${escape(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escape(imageAlt)}" />`,
  ];

  if (schema.length) {
    tags.push(
      `<script type="application/ld+json">${jsonLd({ '@context': 'https://schema.org', '@graph': schema })}</script>`,
    );
  }

  return tags.join('\n    ');
};
