import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faFileInvoice, faInbox, faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import styles from './Problems.module.scss';

const PROBLEMS: { id: string; icon: IconDefinition }[] = [
  { id: 'leads', icon: faInbox },
  { id: 'documents', icon: faFileInvoice },
  { id: 'scattered', icon: faLayerGroup },
];

export default function Problems() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.problems} eyebrow={t('problems.eyebrow')} title={t('problems.title')} subtitle={t('problems.subtitle')}>
      <div className={styles.grid}>
        {PROBLEMS.map(({ id, icon }) => (
          <article key={id} className={styles.card}>
            <span className={styles.icon}>
              <FontAwesomeIcon icon={icon} />
            </span>
            <h3 className={styles.problem}>{t(`problems.items.${id}.problem`)}</h3>
            <p className={styles.solution}>
              <FontAwesomeIcon icon={faArrowRight} className={styles.arrow} />
              {t(`problems.items.${id}.solution`)}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
