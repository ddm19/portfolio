import type { TFunction } from 'i18next';
import type { Language } from '../i18n';
import { AUTOMATION_PLANS, CONTACT, WEB_PLANS, planPrices } from 'config/site';
import type { Plan } from 'config/site';
import { FAQ_KEYS } from 'config/faq';
import type { FaqVariant } from 'config/faq';
import type { RouteId } from 'router/routes';
import { SITE_URL, ogImage, routeMeta, routeUrl } from './meta';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
export const BRAND = 'TheDM · Dani Domenech';
const LANGUAGES = ['es', 'en'];

const AREA_NAMES: Record<Language, [string, string, string, string, string]> = {
  es: ['Alicante', 'Comunidad Valenciana', 'España', 'Europa', 'Latinoamérica'],
  en: ['Alicante', 'Valencian Community', 'Spain', 'Europe', 'Latin America'],
};

const areaServed = (lang: Language) => {
  const [city, region, country, europe, latam] = AREA_NAMES[lang];
  return [
    { '@type': 'City', name: city },
    { '@type': 'AdministrativeArea', name: region },
    { '@type': 'Country', name: country },
    { '@type': 'Place', name: europe },
    { '@type': 'Place', name: latam },
  ];
};

const organization = (lang: Language, t: TFunction) => ({
  '@type': 'ProfessionalService',
  '@id': ORGANIZATION_ID,
  name: BRAND,
  url: routeUrl('home', lang),
  logo: `${SITE_URL}/logo.webp`,
  image: ogImage('home', lang),
  description: t('seo.home.description'),
  telephone: CONTACT.phoneDisplay,
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'San Vicente del Raspeig',
    addressRegion: 'Alicante',
    addressCountry: 'ES',
  },
  areaServed: areaServed(lang),
  knowsLanguage: LANGUAGES,
  founder: { '@id': PERSON_ID },
  sameAs: [CONTACT.linkedin],
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@id': `${routeUrl('automation', lang)}#service` } },
    { '@type': 'Offer', itemOffered: { '@id': `${routeUrl('web', lang)}#service` } },
  ],
});

const person = (t: TFunction) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Dani Domenech',
  jobTitle: t('seo.person.jobTitle'),
  worksFor: { '@id': ORGANIZATION_ID },
  sameAs: [CONTACT.linkedin],
  knowsLanguage: LANGUAGES,
  knowsAbout: ['n8n', 'Make', 'AI process automation', 'Web development', 'React', 'TypeScript'],
});

const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: BRAND,
  inLanguage: LANGUAGES,
  publisher: { '@id': ORGANIZATION_ID },
});

const webPage = (routeId: RouteId, lang: Language, t: TFunction, about: string) => {
  const meta = routeMeta(routeId, lang, t);
  return {
    '@type': 'WebPage',
    '@id': `${meta.url}#webpage`,
    url: meta.url,
    name: meta.title,
    description: meta.description,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': about },
    primaryImageOfPage: ogImage(routeId, lang),
  };
};

const breadcrumb = (routeId: RouteId, lang: Language, t: TFunction) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: t('header.nav.home'), item: routeUrl('home', lang) },
    { '@type': 'ListItem', position: 2, name: t(`seo.${routeId}.breadcrumb`), item: routeUrl(routeId, lang) },
  ],
});

const offers = (plans: Plan<string>[], namespace: 'plans' | 'web', t: TFunction) => ({
  '@type': 'OfferCatalog',
  name: t(`${namespace}.title`),
  itemListElement: plans.map((plan) => ({
    '@type': 'Offer',
    name: t(`${namespace}.items.${plan.id}.name`),
    description: t(`${namespace}.items.${plan.id}.description`),
    ...(plan.price === undefined
      ? {}
      : { priceSpecification: { '@type': 'PriceSpecification', minPrice: plan.price, priceCurrency: 'EUR' } }),
  })),
});

const faqPage = (routeId: RouteId, variant: FaqVariant, lang: Language, t: TFunction) => {
  const prices = planPrices(lang);
  return {
    '@type': 'FAQPage',
    '@id': `${routeUrl(routeId, lang)}#faq`,
    inLanguage: lang,
    mainEntity: FAQ_KEYS[variant].map((key) => ({
      '@type': 'Question',
      name: t(`faq.${variant}.${key}.question`),
      acceptedAnswer: { '@type': 'Answer', text: t(`faq.${variant}.${key}.answer`, { prices }) },
    })),
  };
};

const service = (routeId: 'automation' | 'web', lang: Language, t: TFunction) => ({
  '@type': 'Service',
  '@id': `${routeUrl(routeId, lang)}#service`,
  name: t(`seo.${routeId}.serviceName`),
  serviceType: t(`seo.${routeId}.serviceType`),
  description: t(`seo.${routeId}.description`),
  url: routeUrl(routeId, lang),
  image: ogImage(routeId, lang),
  provider: { '@id': ORGANIZATION_ID },
  areaServed: areaServed(lang),
  availableLanguage: LANGUAGES,
  hasOfferCatalog: routeId === 'automation' ? offers(AUTOMATION_PLANS, 'plans', t) : offers(WEB_PLANS, 'web', t),
});

export const buildSchema = (routeId: RouteId, lang: Language, t: TFunction) => {
  switch (routeId) {
    case 'home':
      return [website(), webPage('home', lang, t, ORGANIZATION_ID), organization(lang, t), person(t)];
    case 'automation':
    case 'web':
      return [
        webPage(routeId, lang, t, `${routeUrl(routeId, lang)}#service`),
        service(routeId, lang, t),
        breadcrumb(routeId, lang, t),
        faqPage(routeId, routeId, lang, t),
      ];
    default:
      return [];
  }
};
