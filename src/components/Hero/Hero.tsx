import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faArrowDown, faCheck } from '@fortawesome/free-solid-svg-icons';
import { minPrice } from 'config/site';
import type { Plan } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import { formatPrice } from 'utils/formatPrice';
import { whatsappLink } from 'utils/whatsappLink';
import ButtonLink from 'components/ui/ButtonLink';
import Tilt from 'components/ui/Tilt';
import styles from './Hero.module.scss';

interface HeroProps {
  namespace: 'hero' | 'webHero';
  plans: Plan<string>[];
  visual: ReactNode;
}

const TRUST_ITEMS = ['price', 'call', 'delivery'] as const;

export default function Hero({ namespace, plans, visual }: HeroProps) {
  const { t, i18n } = useTranslation();
  const price = formatPrice(minPrice(plans), i18n.language);

  return (
    <section id={SECTION_IDS.home} className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t(`${namespace}.eyebrow`)}</p>
          <h1 className={styles.title}>
            {t(`${namespace}.titleStart`)} <span className={styles.highlight}>{t(`${namespace}.titleHighlight`)}</span>
          </h1>
          <p className={styles.subtitle}>{t(`${namespace}.subtitle`)}</p>
          <div className={styles.actions}>
            <ButtonLink href={whatsappLink(t(`${namespace}.whatsappMessage`))} external>
              <FontAwesomeIcon icon={faWhatsapp} /> {t(`${namespace}.ctaPrimary`)}
            </ButtonLink>
            <ButtonLink href={`#${SECTION_IDS.plans}`} variant="secondary">
              {t(`${namespace}.ctaSecondary`)} <FontAwesomeIcon icon={faArrowDown} />
            </ButtonLink>
          </div>
          <ul className={styles.trust}>
            {TRUST_ITEMS.map((item) => (
              <li key={item}>
                <FontAwesomeIcon icon={faCheck} className={styles.trustIcon} /> {t(`${namespace}.trust.${item}`, { price })}
              </li>
            ))}
          </ul>
        </div>

        <Tilt className={styles.visual} max={4}>
          <figure aria-label={t(`${namespace}.visualLabel`)}>{visual}</figure>
        </Tilt>
      </div>
    </section>
  );
}
