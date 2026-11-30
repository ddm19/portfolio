import { CONTACT } from 'config/site';

export const whatsappLink = (message: string) => `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
