import { formatPrice } from 'utils/formatPrice';

export const CONTACT = {
  email: 'domenechmorenodaniel@gmail.com',
  phone: '+34653582886',
  phoneDisplay: '+34 653 58 28 86',
  whatsapp: 'https://wa.me/34653582886',
  linkedin: 'https://www.linkedin.com/in/dani-domenech-moreno-05aa011a8',
  formEndpoint: 'https://formspree.io/f/mkgzewkd',
};

export interface Plan<Id extends string> {
  id: Id;
  price?: number;
  featured?: boolean;
}

export type PlanId = 'express' | 'leads' | 'documents' | 'custom';

export const AUTOMATION_PLANS: Plan<PlanId>[] = [
  { id: 'express', price: 190 },
  { id: 'leads', price: 390, featured: true },
  { id: 'documents', price: 390 },
  { id: 'custom' },
];

export type WebPlanId = 'landing' | 'corporate' | 'shop' | 'app';

export const WEB_PLANS: Plan<WebPlanId>[] = [
  { id: 'landing', price: 490 },
  { id: 'corporate', price: 990 },
  { id: 'shop', price: 1490 },
  { id: 'app' },
];

export const minPrice = (plans: Plan<string>[]) =>
  Math.min(...plans.flatMap((plan) => (plan.price === undefined ? [] : [plan.price])));

export type DemoId = 'leads' | 'documents' | 'digest';

export interface Demo {
  id: DemoId;
  videoUrl?: string;
  templateUrl?: string;
}

export const DEMOS: Demo[] = [
  { id: 'leads' },
  { id: 'documents' },
  { id: 'digest' },
];

export const planPrices = (language: string) =>
  Object.fromEntries(
    [...AUTOMATION_PLANS, ...WEB_PLANS].flatMap((plan) =>
      plan.price === undefined ? [] : [[plan.id, formatPrice(plan.price, language)]],
    ),
  );
