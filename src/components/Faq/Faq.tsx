import { useTranslation } from 'react-i18next';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import styles from './Faq.module.scss';

const FAQ_KEYS = ['tech', 'tools', 'costs', 'data', 'support', 'remote'] as const;

export default function Faq() {
  const { t } = useTranslation();

  return (
    <Section id={SECTION_IDS.faq} tone="raised" eyebrow={t('faq.eyebrow')} title={t('faq.title')}>
      <div className={styles.list}>
        {FAQ_KEYS.map((key) => (
          <details key={key} className={styles.item}>
            <summary className={styles.question}>{t(`faq.items.${key}.question`)}</summary>
            <p className={styles.answer}>{t(`faq.items.${key}.answer`)}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
