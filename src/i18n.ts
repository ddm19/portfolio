import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import commonES from './locales/es/common.json';
import commonEN from './locales/en/common.json';

export type Language = 'es' | 'en';

export const STORAGE_KEY = 'i18nextLng';

const normalize = (value: string | null | undefined): Language | null => {
  if (!value) return null;
  return value.toLowerCase().startsWith('en') ? 'en' : 'es';
};

const readStored = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

export const detectLanguage = (): Language =>
  normalize(new URLSearchParams(window.location.search).get('lang')) ??
  normalize(readStored()) ??
  normalize(window.navigator.language) ??
  'es';

export const storeLanguage = (lng: Language) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    return;
  }
};

export const initI18n = (lng: Language) => {
  if (!i18n.isInitialized) {
    i18n.use(initReactI18next).init({
      resources: {
        es: { common: commonES },
        en: { common: commonEN },
      },
      lng,
      fallbackLng: 'es',
      supportedLngs: ['es', 'en'],
      ns: ['common'],
      defaultNS: 'common',
      interpolation: { escapeValue: false },
      initAsync: false,
    });
  } else if (i18n.language !== lng) {
    i18n.changeLanguage(lng);
  }
  return i18n;
};

export const currentLanguage = (): Language => (i18n.language?.startsWith('en') ? 'en' : 'es');

export default i18n;
