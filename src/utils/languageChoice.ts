import type { Language } from '../i18n';

const KEY = 'thedm-language';

export const rememberLanguage = (lang: Language) => {
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    return;
  }
};

export const readLanguageChoice = (): Language | null => {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === 'es' || value === 'en' ? value : null;
  } catch {
    return null;
  }
};
