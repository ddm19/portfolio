import { useTranslation } from 'react-i18next';
import { m } from 'motion/react';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import { RevealGroup, RevealItem } from 'components/ui/Reveal';
import styles from './Process.module.scss';

const STEPS = ['call', 'proposal', 'build', 'delivery'] as const;
const NAMESPACES = { automation: 'steps', web: 'webSteps' } as const;

interface ProcessProps {
  variant: 'automation' | 'web';
}

export default function Process({ variant }: ProcessProps) {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.process} eyebrow={t('process.eyebrow')} title={t('process.title')}>
      <RevealGroup as="ol" className={styles.steps}>
        {STEPS.map((step, index) => (
          <RevealItem as="li" key={step} className={styles.step}>
            {index < STEPS.length - 1 && (
              <m.span
                className={styles.connector}
                aria-hidden="true"
                initial={{ scaleX: 0, scaleY: 0 }}
                whileInView={{ scaleX: 1, scaleY: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.35, ease: 'easeInOut' }}
              />
            )}
            <span className={styles.number}>{index + 1}</span>
            <div>
              <p className={styles.when}>{t(`process.${NAMESPACES[variant]}.${step}.when`)}</p>
              <h3 className={styles.title}>{t(`process.${NAMESPACES[variant]}.${step}.title`)}</h3>
              <p className={styles.description}>{t(`process.${NAMESPACES[variant]}.${step}.description`)}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
