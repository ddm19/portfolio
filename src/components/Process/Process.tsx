import { useTranslation } from 'react-i18next';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import styles from './Process.module.scss';

const STEPS = ['call', 'proposal', 'build', 'delivery'] as const;

export default function Process() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.process} tone="raised" eyebrow={t('process.eyebrow')} title={t('process.title')}>
      <ol className={styles.steps}>
        {STEPS.map((step, index) => (
          <li key={step} className={styles.step}>
            <span className={styles.number}>{index + 1}</span>
            <h3 className={styles.title}>{t(`process.steps.${step}.title`)}</h3>
            <p className={styles.description}>{t(`process.steps.${step}.description`)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
