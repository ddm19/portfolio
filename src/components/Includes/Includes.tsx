import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartLine,
  faCreditCard,
  faGaugeHigh,
  faLanguage,
  faMobileScreen,
  faPlug,
  faTableColumns,
  faUserShield,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import styles from './Includes.module.scss';

const ITEMS: { id: string; icon: IconDefinition }[] = [
  { id: 'design', icon: faMobileScreen },
  { id: 'seo', icon: faChartLine },
  { id: 'forms', icon: faPlug },
  { id: 'payments', icon: faCreditCard },
  { id: 'panel', icon: faTableColumns },
  { id: 'users', icon: faUserShield },
  { id: 'languages', icon: faLanguage },
  { id: 'speed', icon: faGaugeHigh },
];

export default function Includes() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.includes} layout="split" eyebrow={t('includes.eyebrow')} title={t('includes.title')} subtitle={t('includes.subtitle')}>
      <RevealGroup as="ul" className={styles.grid}>
        {ITEMS.map(({ id, icon }) => (
          <RevealItem as="li" key={id} className={styles.item}>
            <span className={styles.icon}>
              <FontAwesomeIcon icon={icon} />
            </span>
            <div>
              <h3 className={styles.title}>{t(`includes.items.${id}.title`)}</h3>
              <p className={styles.text}>{t(`includes.items.${id}.text`)}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
