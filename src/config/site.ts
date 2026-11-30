export const CONTACT = {
  email: 'domenechmorenodaniel@gmail.com',
  whatsapp: 'https://wa.me/34653582886',
  linkedin: 'https://www.linkedin.com/in/dani-domenech-moreno-05aa011a8',
  github: 'https://github.com/ddm19',
  formEndpoint: 'https://formspree.io/f/mkgzewkd',
};

export const DAY_RATE = 180;

export type PlanId = 'express' | 'leads' | 'documents' | 'custom';

export interface AutomationPlan {
  id: PlanId;
  price: number;
  priceFrom?: boolean;
  perDay?: boolean;
  featured?: boolean;
}

export const AUTOMATION_PLANS: AutomationPlan[] = [
  { id: 'express', price: 190 },
  { id: 'leads', price: 390, featured: true },
  { id: 'documents', price: 390 },
  { id: 'custom', price: DAY_RATE, priceFrom: true, perDay: true },
];

export const MAINTENANCE_PRICE = 39;

export type WebPlanId = 'landing' | 'corporate' | 'shop' | 'app';

export interface WebPlan {
  id: WebPlanId;
  price: number;
  priceFrom?: boolean;
  perDay?: boolean;
}

export const WEB_PLANS: WebPlan[] = [
  { id: 'landing', price: 490 },
  { id: 'corporate', price: 990 },
  { id: 'shop', price: 1490, priceFrom: true },
  { id: 'app', price: DAY_RATE, priceFrom: true, perDay: true },
];

export const WEB_MAINTENANCE_PRICE = 35;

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
