import { useTranslation } from 'react-i18next';
import { m } from 'motion/react';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import styles from './Process.module.scss';

const STEPS = ['call', 'proposal', 'build', 'delivery'] as const;

export default function Process() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.process} tone="raised" eyebrow={t('process.eyebrow')} title={t('process.title')}>
      <div className={styles.timeline}>
        <m.span
          className={styles.track}
          aria-hidden="true"
          initial={{ scaleX: 0, scaleY: 0 }}
          whileInView={{ scaleX: 1, scaleY: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        <RevealGroup as="ol" className={styles.steps}>
          {STEPS.map((step, index) => (
            <RevealItem as="li" key={step} className={styles.step}>
              <span className={styles.number}>{index + 1}</span>
              <div>
                <p className={styles.when}>{t(`process.steps.${step}.when`)}</p>
                <h3 className={styles.title}>{t(`process.steps.${step}.title`)}</h3>
                <p className={styles.description}>{t(`process.steps.${step}.description`)}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
