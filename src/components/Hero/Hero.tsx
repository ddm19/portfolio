import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faArrowDown, faCheck, faEnvelopeOpenText } from '@fortawesome/free-solid-svg-icons';
import { CONTACT } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import ButtonLink from 'components/ui/ButtonLink';
import styles from './Hero.module.scss';

const FLOW_STEPS = ['saved', 'replied', 'notified'] as const;
const TRUST_ITEMS = ['price', 'delivery', 'direct'] as const;

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id={SECTION_IDS.home} className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t('hero.eyebrow')}</p>
          <h1 className={styles.title}>
            {t('hero.titleStart')} <span className={styles.highlight}>{t('hero.titleHighlight')}</span>
          </h1>
          <p className={styles.subtitle}>{t('hero.subtitle')}</p>
          <div className={styles.actions}>
            <ButtonLink href={CONTACT.whatsapp} external>
              <FontAwesomeIcon icon={faWhatsapp} /> {t('hero.ctaPrimary')}
            </ButtonLink>
            <ButtonLink href={`#${SECTION_IDS.demos}`} variant="secondary">
              {t('hero.ctaSecondary')} <FontAwesomeIcon icon={faArrowDown} />
            </ButtonLink>
          </div>
          <ul className={styles.trust}>
            {TRUST_ITEMS.map((item) => (
              <li key={item}>
                <FontAwesomeIcon icon={faCheck} className={styles.trustIcon} /> {t(`hero.trust.${item}`)}
              </li>
            ))}
          </ul>
        </div>

        <figure className={styles.flow} aria-label={t('hero.flow.label')}>
          <div className={styles.incoming}>
            <span className={styles.incomingIcon}>
              <FontAwesomeIcon icon={faEnvelopeOpenText} />
            </span>
            <div>
              <p className={styles.incomingMeta}>{t('hero.flow.source')}</p>
              <p className={styles.incomingText}>{t('hero.flow.message')}</p>
            </div>
          </div>
          <ol className={styles.steps}>
            {FLOW_STEPS.map((step) => (
              <li key={step} className={styles.step}>
                <span className={styles.stepIcon}>
                  <FontAwesomeIcon icon={faCheck} />
                </span>
                {t(`hero.flow.steps.${step}`)}
              </li>
            ))}
          </ol>
          <figcaption className={styles.caption}>{t('hero.flow.caption')}</figcaption>
        </figure>
      </div>
    </section>
  );
}
