import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { FAQ_KEYS } from 'config/faq';
import type { FaqVariant } from 'config/faq';
import { planPrices } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import { Reveal, RevealGroup, RevealItem } from 'components/ui/Reveal';
import { whatsappLink } from 'utils/whatsappLink';
import styles from './Faq.module.scss';

interface FaqProps {
  variant: FaqVariant;
}

export default function Faq({ variant }: FaqProps) {
  const { t, i18n } = useTranslation();
  const prices = planPrices(i18n.language);

  return (
    <Section
      id={SECTION_IDS.faq}
      tone="raised"
      layout="split"
      eyebrow={t('faq.eyebrow')}
      title={t(`faq.titles.${variant}`)}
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
        {FAQ_KEYS[variant].map((key) => (
          <RevealItem key={key}>
            <details className={styles.item}>
              <summary className={styles.question}>{t(`faq.${variant}.${key}.question`)}</summary>
              <p className={styles.answer}>{t(`faq.${variant}.${key}.answer`, { prices })}</p>
            </details>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
