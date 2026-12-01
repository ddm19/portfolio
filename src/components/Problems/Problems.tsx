import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCircleCheck, faFileInvoice, faInbox, faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import styles from './Problems.module.scss';

const PROBLEMS: { id: string; icon: IconDefinition }[] = [
  { id: 'leads', icon: faInbox },
  { id: 'documents', icon: faFileInvoice },
  { id: 'scattered', icon: faLayerGroup },
];

export default function Problems() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.problems} layout="split" eyebrow={t('problems.eyebrow')} title={t('problems.title')} subtitle={t('problems.subtitle')}>
      <RevealGroup as="ul" className={styles.list}>
        {PROBLEMS.map(({ id, icon }) => (
          <RevealItem as="li" key={id} className={styles.row}>
            <div className={styles.before}>
              <span className={styles.icon}>
                <FontAwesomeIcon icon={icon} />
              </span>
              <div>
                <p className={styles.tag}>{t('problems.before')}</p>
                <h3 className={styles.problem}>{t(`problems.items.${id}.problem`)}</h3>
              </div>
            </div>
            <FontAwesomeIcon icon={faArrowRight} className={styles.arrow} />
            <div className={styles.after}>
              <p className={styles.tagAfter}>
                <FontAwesomeIcon icon={faCircleCheck} /> {t('problems.after')}
              </p>
              <p className={styles.solution}>{t(`problems.items.${id}.solution`)}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
