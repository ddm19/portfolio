import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import { Reveal, RevealGroup, RevealItem } from 'components/ui/Reveal';
import { whatsappLink } from 'utils/whatsappLink';
import styles from './Faq.module.scss';

const FAQ_KEYS = ['tech', 'tools', 'costs', 'data', 'support', 'remote'] as const;

export default function Faq() {
  const { t } = useTranslation();

  return (
    <Section
      id={SECTION_IDS.faq}
      tone="raised"
      layout="split"
      eyebrow={t('faq.eyebrow')}
      title={t('faq.title')}
      aside={
        <Reveal as="aside" className={styles.cta} delay={0.15}>
          <p className={styles.ctaTitle}>{t('faq.cta.title')}</p>
          <p className={styles.ctaText}>{t('faq.cta.text')}</p>
          <ButtonLink href={whatsappLink(t('faq.cta.message'))} external>
            <FontAwesomeIcon icon={faWhatsapp} /> {t('faq.cta.button')}
          </ButtonLink>
        </Reveal>
      }
    >
      <RevealGroup className={styles.list}>
        {FAQ_KEYS.map((key) => (
          <RevealItem key={key}>
            <details className={styles.item}>
              <summary className={styles.question}>{t(`faq.items.${key}.question`)}</summary>
              <p className={styles.answer}>{t(`faq.items.${key}.answer`)}</p>
            </details>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
