import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCheck, faLaptopCode, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { AUTOMATION_PLANS, WEB_PLANS, minPrice } from 'config/site';
import type { Plan } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import { usePath } from 'router/context';
import { formatPrice } from 'utils/formatPrice';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import styles from './Services.module.scss';

const PILLARS: { id: 'automation' | 'web'; icon: IconDefinition; plans: Plan<string>[]; target: 'automation' | 'web' }[] = [
  { id: 'automation', icon: faWandMagicSparkles, plans: AUTOMATION_PLANS, target: 'automation' },
  { id: 'web', icon: faLaptopCode, plans: WEB_PLANS, target: 'web' },
];

export default function Services() {
  const { t, i18n } = useTranslation();
  const path = usePath();

  return (
    <Section id={SECTION_IDS.services} eyebrow={t('services.eyebrow')} title={t('services.title')} subtitle={t('services.subtitle')}>
      <RevealGroup className={styles.grid}>
        {PILLARS.map(({ id, icon, plans, target }) => {
          const examples = t(`services.items.${id}.examples`, { returnObjects: true }) as string[];
          return (
            <RevealItem as="article" key={id} className={`${styles.pillar} ${styles[id]}`}>
              <div className={styles.head}>
                <span className={styles.icon}>
                  <FontAwesomeIcon icon={icon} />
                </span>
                <p className={styles.from}>
                  {t('pricing.from')} <strong>{formatPrice(minPrice(plans), i18n.language)}</strong>
                </p>
              </div>
              <h3 className={styles.title}>{t(`services.items.${id}.title`)}</h3>
              <p className={styles.text}>{t(`services.items.${id}.text`)}</p>
              <ul className={styles.examples}>
                {examples.map((example) => (
                  <li key={example}>
                    <FontAwesomeIcon icon={faCheck} className={styles.check} />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink href={path(target)} variant={id === 'automation' ? 'primary' : 'secondary'}>
                {t(`services.items.${id}.cta`)} <FontAwesomeIcon icon={faArrowRight} />
              </ButtonLink>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
