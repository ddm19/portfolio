import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'router/context';
import Link from 'router/Link';
import { routePath } from 'router/routes';
import { readLanguageChoice, rememberLanguage } from 'utils/languageChoice';
import styles from './LanguageHint.module.scss';

export default function LanguageHint() {
  const { t } = useTranslation();
  const { routeId, lang } = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const browserLanguage = window.navigator.language?.toLowerCase() ?? 'es';
    setVisible(lang === 'es' && !browserLanguage.startsWith('es') && !readLanguageChoice());
  }, [lang]);

  if (!visible) return null;

  const dismiss = () => {
    rememberLanguage('es');
    setVisible(false);
  };

  return (
    <div className={styles.hint} lang="en" role="note">
      <p className={styles.text}>{t('languageHint.text')}</p>
      <Link href={routePath(routeId, 'en')} hrefLang="en" className={styles.cta} onClick={() => rememberLanguage('en')}>
        {t('languageHint.cta')} <FontAwesomeIcon icon={faArrowRight} />
      </Link>
      <button type="button" className={styles.close} aria-label={t('languageHint.close')} onClick={dismiss}>
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </div>
  );
}
