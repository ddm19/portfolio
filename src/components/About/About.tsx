import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { CONTACT } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import ButtonLink from 'components/ui/ButtonLink';
import { Reveal, RevealGroup, RevealItem } from 'components/ui/Reveal';
import { whatsappLink } from 'utils/whatsappLink';
import styles from './About.module.scss';

const FACTS = ['since', 'response', 'price'] as const;

export default function About() {
  const { t } = useTranslation();
  const paragraphs = t('about.paragraphs', { returnObjects: true }) as string[];

  return (
    <section id={SECTION_IDS.about} className={styles.about}>
      <div className={styles.inner}>
        <Reveal className={styles.visual}>
          <div className={styles.portrait}>
            <img src="/logo_engineer.webp" alt={t('about.imageAlt')} width={520} height={520} loading="lazy" />
          </div>
          <p className={styles.signature}>
            <strong>Dani Domenech</strong>
            <span>
              <FontAwesomeIcon icon={faLocationDot} /> {t('about.location')}
            </span>
          </p>
        </Reveal>

        <div className={styles.copy}>
          <Reveal as="header">
            <p className={styles.eyebrow}>{t('about.eyebrow')}</p>
            <h2 className={styles.title}>{t('about.title')}</h2>
          </Reveal>
          <Reveal className={styles.text} delay={0.1}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <RevealGroup as="dl" className={styles.facts}>
            {FACTS.map((fact) => (
              <RevealItem key={fact} className={styles.fact}>
                <dt className={styles.factValue}>{t(`about.facts.${fact}.value`)}</dt>
                <dd className={styles.factLabel}>{t(`about.facts.${fact}.label`)}</dd>
              </RevealItem>
            ))}
          </RevealGroup>
          <div className={styles.links}>
            <ButtonLink href={whatsappLink(t('contact.whatsappDefault'))} external>
              <FontAwesomeIcon icon={faWhatsapp} /> {t('about.cta')}
            </ButtonLink>
            <ButtonLink href={CONTACT.linkedin} variant="secondary" external>
              <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
