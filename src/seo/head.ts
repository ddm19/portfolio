import i18n from '../i18n';
import type { RouteId } from 'router/routes';
import { OG_IMAGES, routeMeta } from './meta';
import { BRAND, buildSchema } from './schema';

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\u003c');

export const buildHead = (routeId: RouteId) => {
  const t = i18n.getFixedT('es');
  const meta = routeMeta(routeId, t);
  const image = OG_IMAGES[routeId];
  const imageAlt = t(`seo.${routeId}.imageAlt`);
  const schema = buildSchema(routeId, t);

  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${meta.url}" />`,
    ...(meta.noindex
      ? []
      : [
          `<link rel="alternate" hreflang="es" href="${meta.url}" />`,
          `<link rel="alternate" hreflang="en" href="${meta.url}?lang=en" />`,
          `<link rel="alternate" hreflang="x-default" href="${meta.url}" />`,
        ]),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(BRAND)}" />`,
    `<meta property="og:locale" content="es_ES" />`,
    `<meta property="og:locale:alternate" content="en_GB" />`,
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
