import type { TFunction } from 'i18next';
import { AUTOMATION_PLANS, CONTACT, WEB_PLANS, planPrices } from 'config/site';
import type { Plan } from 'config/site';
import { FAQ_KEYS } from 'config/faq';
import type { FaqVariant } from 'config/faq';
import type { RouteId } from 'router/routes';
import { OG_IMAGES, SITE_URL, routeUrl } from './meta';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
export const BRAND = 'TheDM · Dani Domenech';
const LANGUAGES = ['es', 'en'];

const AREA_SERVED = [
  { '@type': 'City', name: 'Alicante' },
  { '@type': 'AdministrativeArea', name: 'Comunidad Valenciana' },
  { '@type': 'Country', name: 'España' },
  { '@type': 'Place', name: 'Europa' },
  { '@type': 'Place', name: 'Latinoamérica' },
];

const organization = (t: TFunction) => ({
  '@type': 'ProfessionalService',
  '@id': ORGANIZATION_ID,
  name: BRAND,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.webp`,
  image: OG_IMAGES.home,
  description: t('seo.home.description'),
  telephone: CONTACT.phoneDisplay,
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'San Vicente del Raspeig',
    addressRegion: 'Alicante',
    addressCountry: 'ES',
  },
  areaServed: AREA_SERVED,
  knowsLanguage: LANGUAGES,
  founder: { '@id': PERSON_ID },
  sameAs: [CONTACT.linkedin],
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@id': `${routeUrl('automation')}#service` } },
    { '@type': 'Offer', itemOffered: { '@id': `${routeUrl('web')}#service` } },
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
  knowsAbout: ['n8n', 'Make', 'Automatización de procesos', 'Inteligencia artificial', 'Desarrollo web', 'React', 'TypeScript'],
});

const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: BRAND,
  inLanguage: LANGUAGES,
  publisher: { '@id': ORGANIZATION_ID },
});

const breadcrumb = (routeId: RouteId, t: TFunction) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: t('header.nav.home'), item: routeUrl('home') },
    { '@type': 'ListItem', position: 2, name: t(`seo.${routeId}.breadcrumb`), item: routeUrl(routeId) },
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

const faqPage = (variant: FaqVariant, t: TFunction) => {
  const prices = planPrices('es');
  return {
    '@type': 'FAQPage',
    mainEntity: FAQ_KEYS[variant].map((key) => ({
      '@type': 'Question',
      name: t(`faq.${variant}.${key}.question`),
      acceptedAnswer: { '@type': 'Answer', text: t(`faq.${variant}.${key}.answer`, { prices }) },
    })),
  };
};

const service = (routeId: 'automation' | 'web', t: TFunction) => ({
  '@type': 'Service',
  '@id': `${routeUrl(routeId)}#service`,
  name: t(`seo.${routeId}.serviceName`),
  serviceType: t(`seo.${routeId}.serviceType`),
  description: t(`seo.${routeId}.description`),
  url: routeUrl(routeId),
  image: OG_IMAGES[routeId],
  provider: { '@id': ORGANIZATION_ID },
  areaServed: AREA_SERVED,
  availableLanguage: LANGUAGES,
  hasOfferCatalog: routeId === 'automation' ? offers(AUTOMATION_PLANS, 'plans', t) : offers(WEB_PLANS, 'web', t),
});

export const buildSchema = (routeId: RouteId, t: TFunction) => {
  switch (routeId) {
    case 'home':
      return [website(), organization(t), person(t)];
    case 'automation':
      return [service('automation', t), breadcrumb('automation', t), faqPage('automation', t)];
    case 'web':
      return [service('web', t), breadcrumb('web', t), faqPage('web', t)];
    default:
      return [];
  }
};
