import { useTranslation } from 'react-i18next';
import { setLanguage } from '../../i18n';
import { FlagEs, FlagGb } from './Flags';
import styles from './LanguageSwitcher.module.scss';

const LANGUAGES = [
  { code: 'es', name: 'Español', Flag: FlagEs },
  { code: 'en', name: 'English', Flag: FlagGb },
] as const;

type Language = (typeof LANGUAGES)[number]['code'];

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const current: Language = i18n.language.startsWith('en') ? 'en' : 'es';

  const changeLanguage = (language: Language) => {
    setLanguage(language);
    const url = new URL(window.location.href);
    if (language === 'en') {
      url.searchParams.set('lang', 'en');
    } else {
      url.searchParams.delete('lang');
    }
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <div className={styles.switcher} role="group" aria-label={t('header.language')}>
      {LANGUAGES.map(({ code, name, Flag }) => (
        <button
          key={code}
          type="button"
          lang={code}
          className={`${styles.option} ${current === code ? styles.active : ''}`}
          aria-pressed={current === code}
          aria-label={name}
          title={name}
          onClick={() => changeLanguage(code)}
        >
          <span className={styles.flag}>
            <Flag />
          </span>
          <span className={styles.code}>{code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
