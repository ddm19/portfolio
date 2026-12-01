import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faArrowDown, faCheck } from '@fortawesome/free-solid-svg-icons';
import { AUTOMATION_PLANS } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import { formatPrice } from 'utils/formatPrice';
import { whatsappLink } from 'utils/whatsappLink';
import ButtonLink from 'components/ui/ButtonLink';
import Tilt from 'components/ui/Tilt';
import HeroFlow from './HeroFlow';
import styles from './Hero.module.scss';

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

        <Tilt className={styles.visual} max={4}>
          <figure aria-label={t('hero.flow.label')}>
            <HeroFlow />
          </figure>
        </Tilt>
      </div>
    </section>
  );
}
