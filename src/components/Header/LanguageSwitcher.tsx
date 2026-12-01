import type { ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import type { Language } from '../../i18n';
import { useRouter } from 'router/context';
import Link from 'router/Link';
import { routePath } from 'router/routes';
import { rememberLanguage } from 'utils/languageChoice';
import { FlagEs, FlagGb } from './Flags';
import styles from './LanguageSwitcher.module.scss';

const LANGUAGES: { code: Language; name: string; Flag: ComponentType }[] = [
  { code: 'es', name: 'Español', Flag: FlagEs },
  { code: 'en', name: 'English', Flag: FlagGb },
];

export default function LanguageSwitcher() {
  const { t } = useTranslation();
  const { routeId, lang } = useRouter();

  return (
    <div className={styles.switcher} role="group" aria-label={t('header.language')}>
      {LANGUAGES.map(({ code, name, Flag }) => (
        <Link
          key={code}
          href={routePath(routeId, code)}
          hrefLang={code}
          lang={code}
          className={`${styles.option} ${lang === code ? styles.active : ''}`}
          aria-current={lang === code ? 'true' : undefined}
          aria-label={name}
          title={name}
          onClick={() => rememberLanguage(code)}
        >
          <span className={styles.flag}>
            <Flag />
          </span>
          <span className={styles.code}>{code.toUpperCase()}</span>
        </Link>
      ))}
    </div>
  );
}
