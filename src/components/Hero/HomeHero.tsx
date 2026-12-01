import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faArrowDown, faCheck } from '@fortawesome/free-solid-svg-icons';
import { SECTION_IDS } from 'config/sections';
import { whatsappLink } from 'utils/whatsappLink';
import ButtonLink from 'components/ui/ButtonLink';
import styles from './Hero.module.scss';

const TRUST_ITEMS = ['quote', 'call', 'direct'] as const;

export default function HomeHero() {
  const { t } = useTranslation();

  return (
    <section id={SECTION_IDS.home} className={`${styles.hero} ${styles.centered}`}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{t('homeHero.eyebrow')}</p>
        <h1 className={styles.title}>
          {t('homeHero.titleStart')} <span className={styles.highlight}>{t('homeHero.titleHighlight')}</span>
        </h1>
        <p className={styles.subtitle}>{t('homeHero.subtitle')}</p>
        <div className={styles.actions}>
          <ButtonLink href={whatsappLink(t('contact.whatsappDefault'))} external>
            <FontAwesomeIcon icon={faWhatsapp} /> {t('homeHero.ctaPrimary')}
          </ButtonLink>
          <ButtonLink href={`#${SECTION_IDS.services}`} variant="secondary">
            {t('homeHero.ctaSecondary')} <FontAwesomeIcon icon={faArrowDown} />
          </ButtonLink>
        </div>
        <ul className={styles.trust}>
          {TRUST_ITEMS.map((item) => (
            <li key={item}>
              <FontAwesomeIcon icon={faCheck} className={styles.trustIcon} /> {t(`homeHero.trust.${item}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
