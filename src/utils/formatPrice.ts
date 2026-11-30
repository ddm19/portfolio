export const formatPrice = (amount: number, language: string) =>
  new Intl.NumberFormat(language.startsWith('en') ? 'en-IE' : 'es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
