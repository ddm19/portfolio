import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import commonES from './locales/es/common.json';

export type Language = 'es' | 'en';

export const initI18n = () => {
  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      resources: {
        es: { common: commonES },
      },
      lng: 'es',
      fallbackLng: 'es',
      supportedLngs: ['es', 'en'],
      ns: ['common'],
      defaultNS: 'common',
      interpolation: { escapeValue: false },
      initAsync: false,
    });
  }
  return i18n;
};

export const setLanguage = async (lng: Language) => {
  if (lng === 'en' && !i18n.hasResourceBundle('en', 'common')) {
    const { default: commonEN } = await import('./locales/en/common.json');
    i18n.addResourceBundle('en', 'common', commonEN);
  }
  if (i18n.language !== lng) await i18n.changeLanguage(lng);
};

export default i18n;
