import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faArrowDown, faCheck, faEnvelopeOpenText } from '@fortawesome/free-solid-svg-icons';
import { AUTOMATION_PLANS } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import { formatPrice } from 'utils/formatPrice';
import { whatsappLink } from 'utils/whatsappLink';
import ButtonLink from 'components/ui/ButtonLink';
import styles from './Hero.module.scss';

const FLOW_STEPS = ['saved', 'replied', 'notified'] as const;
const TRUST_ITEMS = ['price', 'call', 'delivery'] as const;
const MIN_PRICE = Math.min(...AUTOMATION_PLANS.filter((plan) => !plan.perDay).map((plan) => plan.price));

export default function Hero() {
  const { t, i18n } = useTranslation();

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
            <ButtonLink href={whatsappLink(t('contact.whatsappDefault'))} external>
              <FontAwesomeIcon icon={faWhatsapp} /> {t('hero.ctaPrimary')}
            </ButtonLink>
            <ButtonLink href={`#${SECTION_IDS.plans}`} variant="secondary">
              {t('hero.ctaSecondary')} <FontAwesomeIcon icon={faArrowDown} />
            </ButtonLink>
          </div>
          <ul className={styles.trust}>
            {TRUST_ITEMS.map((item) => (
              <li key={item}>
                <FontAwesomeIcon icon={faCheck} className={styles.trustIcon} /> {t(`hero.trust.${item}`, { price: formatPrice(MIN_PRICE, i18n.language) })}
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
